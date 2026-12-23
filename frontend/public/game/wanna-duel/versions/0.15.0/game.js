var ln=[12.9,7.2],Mt=.02,Ln=5,In=.42,xi=.86,We=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),lt=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),nn=(n,e,t)=>({x:n.x+Math.sin(e)*t,z:n.z+Math.cos(e)*t});function Pn(n,e){n.x=Math.min(ln[0]-e,Math.max(e-ln[0],n.x)),n.z=Math.min(ln[1]-e,Math.max(e-ln[1],n.z))}function zd(n,e,t=0){let i=Math.sin(e),s=Math.cos(e),r=Math.abs(i)<1e-9?1/0:((i>0?1:-1)*(ln[0]-t)-n.x)/i,o=Math.abs(s)<1e-9?1/0:((s>0?1:-1)*(ln[1]-t)-n.z)/s;return Math.max(0,Math.min(r,o))}function cr(n,e,t,i){let s=t.x-n.x,r=t.z-n.z,o=Math.sin(e),a=Math.cos(e),l=s*o+r*a,c=s*a-r*o,h=i*i-c*c;if(h<=0)return 1/0;let d=Math.sqrt(h);return l+d<=1e-8?1/0:Math.max(0,l-d)}function is(n,e,t,i,s=0,r){let o=Math.min(i,zd(e,t,s));for(let a of n.obstacles)a.hp&&a!==r&&(o=Math.min(o,cr(e,t,a,a.r+s)));return o}function fn(n,e,t,i){return nn(e,t,is(n,e,t,i,.48))}function $t(n,e,t){let i=We(e,t);return is(n,e,lt(e,t),i,0,t)<i-1e-7}function ss(n,e,t,i,s,r,o=!1){let a={key:i,angle:s,wind:t.wind,recovery:t.recovery,age:0};if(t.retreat)a.from={x:e.x,z:e.z},a.landing=fn(n,e,s+Math.PI,t.retreat);else if(t.shape==="cross")o&&(a.manual=!0),a.landing=fn(n,e,s,Math.min(t.reach,Math.max(0,r)+(o?0:t.beyond)));else if(t.range){if(a.target=nn(e,s,Math.min(t.range,Math.max(0,r))),Pn(a.target,.48),t.shape==="jump"){for(let l of n.obstacles)if(l.hp&&We(a.target,l)<l.r+.48){let c=We(a.target,l)<1e-7?lt(l,e):lt(l,a.target),h=nn(l,c,l.r+.48);We(e,h)>t.range&&(h=nn(l,lt(l,e),l.r+.48)),a.target=h,Pn(h,.48)}}a.from={x:e.x,z:e.z}}return a}var pu=n=>n.pierce?.38:.29;function hr(n,e,t,i,s,r,o=-1,a=null){let l=zd(e,t),c=Math.min(i,l),h=[];for(let[f,g]of n.obstacles.entries()){if(!g.hp||f===o)continue;let x=cr(e,t,g,g.r+s);x<=c&&h.push({t:x,cover:f})}if(a){let f=cr(e,t,a,xi);f<=c&&h.push({t:f,actor:a.seat})}h.sort((f,g)=>f.t-g.t);let d=r&&h[0]?.cover!=null?h.shift():null,u=h[0];return{penetrated:d,end:u,length:u?.t??c,edge:l<=i}}function oa(n,e,t,i,s){let r=nn(e,t,In),o=hr(n,r,t,i.reach-In,pu(i),i.pierce,-1,s),a=o.length+In;return{...o,length:a,steps:Math.max(0,Math.ceil(o.length/((i.speed??15)*Mt))-1)}}var rs={kiln:{name:"\u8D64\u7130\u7089",gift:"\u8840\u5951",effect:"\u4EA4\u51FA 20 \u70B9\u751F\u547D\uFF0C\u4E0B\u5BA4\u6BCF\u6B21\u547D\u4E2D\u5B88\u5C06\u8FFD\u52A0 4 \u70B9\u4F24\u5BB3",cost:20},well:{name:"\u7167\u6708\u4E95",gift:"\u53CC\u6CC9",effect:"\u4E0B\u5BA4\u6E05\u6CC9\u53EF\u7528\u4E24\u6B21\uFF0C\u79BB\u5F00\u540E\u518D\u8E0F\u5165\u5373\u53EF\u89E6\u53D1",cost:0},wind:{name:"\u98CE\u94C3\u53F0",gift:"\u8FFD\u98CE",effect:"\u4E0B\u5BA4\u524D\u4E09\u6B21\u666E\u653B\u989D\u5916\u5C04\u51FA\u4E24\u679A\u8FFD\u98CE\u7BAD",cost:0}};function Vd(n,e){let t=e.earned.length;if(t>=3)return null;let i=n.obstacles.map((o,a)=>o.x<=0?a:-1).filter(o=>o>=0);if(!i.length)return null;let s=i[(e.seed>>>t*5)%i.length],r=Object.keys(rs)[(e.seed%3+t)%3];return{floor:t,pillar:s,id:r,found:!1,loose:!1}}function Gd(n){let{secret:e}=n.vault;if(!e||e.found)return;let t=n.obstacles[e.pillar],i=n.actors[0];if(!t||t.hp>0)return;let s=!e.loose;e.loose=!0,!i.height&&We(i,t)<=1.48&&(e.found=!0),(s||e.found)&&n.events.push({type:e.found?"key":"unlock",x:t.x,z:t.z,r:1,kind:i.kind,seat:0})}function Hd(n,e,t){let i=e.vault.secret;if(!i?.found||e.result?.winner!==0||i.floor!==n.earned.length||n.reward?.floor===i.floor||!["rest","gift"].includes(t))throw Error("\u5BC6\u5BA4\u5C1A\u672A\u5F00\u653E\u6216\u5DF2\u9886\u53D6");let s=t==="gift"?i.id:null,r=s?rs[s].cost:0;if(e.actors[0].hp<=r)throw Error("\u751F\u547D\u4E0D\u8DB3");return{...n,reward:{floor:i.floor,gift:s,health:s?-r:30},discoveries:(n.discoveries??0)+1}}function Wd(n,e){let t=e.vault.secret;return t?.found&&n.reward?.floor!==t.floor?rs[t.id]:null}var qr=2.55,Ul={fuse:"\u7206\u8424",lantern:"\u706F\u7075"};function qd(n,e,t){let i=t&1?1:-1;return e.mobs.map((s,r)=>{let o=s==="lantern"?3.6:-1,a=i*(r?-1:1)*(s==="fuse"?2.1:3.5),c=[{x:o,z:a},{x:6,z:a},{x:r?5:-3,z:i*(r?-1:1)*4.7},{x:r?9:-6,z:i*5}].find(d=>n.obstacles.every(u=>We(d,u)>u.r+.75)),h=s==="fuse"?12:22;return{...c,id:r,kind:s,hp:h,maxHp:h,ready:s==="fuse"?36:e.hard?192:92,until:0,angle:0,hurt:0}})}function aa(n,e){n.hp<=0||(n.hp=Math.max(0,n.hp-e),n.hurt=7)}function mu(n,e,t,i){for(let s of n){let r=1<<s.id;!s.hp||e.grazed&r||cr(e,t,s,.55+e.r)>i||(e.grazed=(e.grazed??0)|r,aa(s,e.damage))}}function Xd(n,e,t,i,s){let[r,o]=n.actors,a=t?3.4:qr,l=c=>We(c,e)<=a&&!$t(n,e,c)&&!c.dash&&!c.height;if(t?(n.vault.kills++,s(n,r,10)):l(r)&&(i[0]+=12),l(o)){let c=t?22:16;i[1]+=c,t&&(r.stats.damage+=c)}n.events.push({type:t?"shatter":"fuse",seat:t?0:1,kind:t?r.kind:o.kind,x:e.x,z:e.z,r:a}),n.vault.rings.push({x:e.x,z:e.z,r:a,won:t,until:n.tick+19}),e.hp=0}function Yd(n,e,t,i){let s=n.actors[0],r=n.vault;r.rings=r.rings.filter(o=>o.until>n.tick);for(let o of r.mobs){if(!o.hp){Xd(n,o,!0,e,t);continue}if(o.hurt&&o.hurt--,o.until){if(n.tick<o.until)continue;o.kind==="fuse"?Xd(n,o,!1,e,t):(i(n,o,1,o.angle,8.5,7),o.until=0,o.ready=n.tick+143);continue}if(n.tick<o.ready)continue;o.angle=lt(o,s);let a=We(o,s);if(o.kind==="fuse"){if(a<2.05&&!$t(n,o,s)){o.until=n.tick+53;continue}let l=fn(n,o,o.angle,.072),c=We(o,l)<.02?fn(n,o,o.angle+(o.id?1:-1)*1.55,.072):l;Object.assign(o,c)}else{if($t(n,o,s)){let l=fn(n,o,o.angle+(o.z>0?1:-1)*1.3,.05);if(!r.fountain||We(l,r.fountain)>2.35){Object.assign(o,l);continue}}o.until=n.tick+48}}r.mobs=r.mobs.filter(o=>o.hp>0)}var Zd={stone:{name:"\u78D0\u77F3",effect:"\u751F\u547D\u4E0A\u9650 +45"},tide:{name:"\u56DE\u6F6E",effect:"\u6BCF\u6B21\u95EA\u73B0\u6062\u590D 18 \u70B9\u751F\u547D"},echo:{name:"\u53E0\u6D6A",effect:"\u6BCF\u7B2C 3 \u6B21\u547D\u4E2D\u8FFD\u52A0 12 \u70B9\u4F24\u5BB3"},edge:{name:"\u7834\u9635",effect:"\u5BF9\u624B\u534A\u8840\u4EE5\u4E0B\u65F6\u4F24\u5BB3 +6"}};function $d(n){let e=n&1?["stone","tide"]:["tide","stone"],t=n&2?["edge","echo"]:["echo","edge"];return{stages:[{foe:"duelist",map:0,style:"balanced",choices:[e[0],t[0]]},{foe:n&4?"ranger":"arcanist",map:n&8?2:1,style:"kite",choices:[e[1],t[1]]},{foe:["breaker","warden","shade"][(n>>>4)%3],map:3,style:"rush",choices:[]}],earned:[]}}function Jd(n,e,t){if(e!==n.earned.length||!n.stages[e]?.choices.includes(t))throw Error("\u672C\u5173\u65E0\u6CD5\u9009\u53D6\u8BE5\u7B26\u5370");return{...n,earned:[...n.earned,t]}}function Nl(n,e){n.charms=[...e.earned],n.charms.includes("stone")&&(n.maxHp+=45,n.hp=n.maxHp)}function Kd(n,e){let t=n.charms.includes("echo")&&(n.stats.hit+1)%3===0,i=n.charms.includes("edge")&&e.hp*2<=e.maxHp;return(t?12:0)+(i?6:0)}var Zr={twin:{name:"\u53CC\u661F\u5F29",effect:"\u6BCF\u4E24\u6B21\u666E\u653B\u8FFD\u52A0\u4E24\u7BAD",link:"fan",bonus:"\u6247\u706B\u4F7F\u4E24\u7BAD\u53D8\u4E3A\u56DB\u7BAD"},moon:{name:"\u6708\u843D",effect:"\u95EA\u73B0\u843D\u5730\u9707\u51FB\uFF0C\u95EA\u73B0\u51B7\u5374\u7F29\u77ED 1 \u79D2",link:"nova",bonus:"\u661F\u8F6E\u4F7F\u9707\u51FB\u534A\u5F84\u6269\u5927 1 \u7C73"}},os={...Zr,...Zd,nova:{name:"\u661F\u8F6E",effect:"\u95EA\u73B0\u8D77\u70B9\u5C04\u51FA 10 \u679A\u661F\u5F39"},fan:{name:"\u6247\u706B",effect:"\u91CD\u62DB\u8D77\u624B\u8FFD\u52A0\u4E09\u5411\u98DE\u5F39"},frost:{name:"\u8E0F\u96EA",effect:"\u666E\u653B\u8D77\u624B\u7F29\u77ED\u95EA\u73B0\u51B7\u5374 0.6 \u79D2"},spring:{name:"\u7518\u9732",effect:"\u6BCF\u6B21\u91CD\u62DB\u8D77\u624B\u6062\u590D 12 \u70B9\u751F\u547D"}},i1=(n,e)=>(Math.imul(n^n>>>16,73244475)>>>0)%e;function gu(n,e){for(let t=n.length-1;t>0;t--){let i=i1(e+t*7919,t+1);[n[t],n[i]]=[n[i],n[t]]}return n}function jd(n){let e=gu(["stone","spring","tide","frost"],n),t=gu(["nova","fan","echo","edge"],n^991),i=t.findIndex(a=>a==="nova"||a==="fan");[t[0],t[i]]=[t[i],t[0]];let s=gu(["arcanist","ranger","shade","warden"],n^127),r=[{foe:"duelist",style:"balanced",map:0,name:"\u5916\u5EAD",mobs:["fuse"]}],o=Array.from({length:3},(a,l)=>[0,1].map(c=>{let h=l===2;return{name:h?"\u738B\u5EA7":c?"\u7130\u5BA4":"\u6CC9\u5BA4",foe:h?"breaker":s[l*2+c],map:h?3:(n+l+c)%2+1,style:h?"rush":c?"counter":"balanced",mobs:h?[]:c?["fuse","lantern"]:[n>>>l+4&1?"fuse":"lantern"],hard:!!c,boss:h,heal:c?20:45,relic:c?t[l]:e[l]}}));return{vault:!0,seed:n,stages:r,doors:o,earned:[],revive:!0,hp:null}}function Qd(n,e,t,i){let s=n.doors[e]?.[t];if(!s||e!==n.earned.length||i<=0)throw Error("\u65E0\u6CD5\u8FDB\u5165\u8BE5\u95E8");return{...n,stages:[...n.stages,s],earned:[...n.earned,s.relic],hp:i+s.heal+(n.reward?.floor===e?n.reward.health:0),boon:n.reward?.floor===e?n.reward.gift:null}}function e0(n,e){if(n.earned.length!==1||n.forged||!Object.hasOwn(Zr,e))throw Error("\u53EA\u80FD\u5728\u7B2C\u4E8C\u5BA4\u901A\u5173\u65F6\u6DEC\u70BC\u4E00\u6B21");return{...n,forged:e}}function Fl(n){return n.forged?[...n.earned,n.forged]:n.earned}function t0(n){if(!n.revive)throw Error("\u590D\u751F\u5DF2\u7528\u5C3D");return{...n,revive:!1,hp:null}}function n0(n,e){let t=e.stages.at(-1),[i,s]=n.actors;n.seed=e.seed+101*e.earned.length>>>0,Nl(i,{earned:Fl(e)}),i.hp=Math.min(i.maxHp,e.hp??i.maxHp),s.hp=s.maxHp=Math.round(s.maxHp*(t.boss?1.12:t.hard?.84:.74));let r={x:0,z:e.seed>>>e.earned.length&1?-5:5};n.vault={fountain:r,secret:Vd(n,e),boon:e.boon,wind:e.boon==="wind"?3:0,recharge:e.boon==="well",mobs:qd(n,t,e.seed>>>e.earned.length),kills:0,rings:[],basics:0,boss:!!t.boss,hard:!!t.hard,second:!1,next:110,volley:0,warning:null}}function Yr(n,e,t,i,s,r){n.shots.push({...nn(e,i,.42),seat:t,kind:"orb",wave:n.tick,id:++n.serial,vx:Math.sin(i)*s,vz:Math.cos(i)*s,r:.29,remaining:22,damage:r})}function i0(n,e){let t=n.vault,[i,s]=n.actors,r=o=>n.events.some(a=>a.type===o&&a.seat===0);if(i.charms.includes("nova")&&r("dash"))for(let o=0;o<10;o++)Yr(n,i.departure,0,o*Math.PI/5,10,10);if(i.charms.includes("frost")&&r("throw")&&(i.cd.dash=Math.max(0,Math.round(i.cd.dash*50-30)/50)),r("cast")&&(i.charms.includes("spring")&&e(n,i,12),i.charms.includes("fan")))for(let o of[-.32,0,.32])Yr(n,i,0,i.angle+o,12,7);if(t.sleeping&&We(i,t.sleeping)>1.65&&(t.fountain=t.sleeping,delete t.sleeping),t.wind>0&&r("throw")){for(let o of[-.16,.16])Yr(n,i,0,i.angle+o,13,9);t.wind--}if(t.fountain&&We(i,t.fountain)<=1.15&&!i.height){t.recharge&&(t.sleeping=t.fountain,t.recharge=!1),t.fountain=null,n.shots=n.shots.filter(o=>o.seat===0),t.warning=null;for(let o of t.mobs)o.kind==="lantern"&&(o.until=0,o.ready=Math.max(o.ready,n.tick+120));t.next=Math.max(t.next,n.tick+120),e(n,i,25),n.events.push({type:"purify",seat:0,kind:i.kind,x:i.x,z:i.z,r:2.1})}if(r("throw")&&i.charms.includes("twin")&&++t.basics%2===0){let o=i.charms.includes("fan")?[-.3,-.09,.09,.3]:[-.09,.09];for(let a of o)Yr(n,i,0,i.angle+a,14,8)}if(r("dash")&&i.charms.includes("moon")&&(i.cd.dash=Math.max(0,Math.round(i.cd.dash*50-50)/50),t.moon={x:i.x,z:i.z,r:i.charms.includes("nova")?4:3,until:n.tick+8}),!(!t.boss&&!t.hard)){if(t.boss&&!t.second&&s.hp*2<=s.maxHp&&(t.second=!0,t.next=Math.min(t.next,n.tick+15),n.events.push({type:"awaken",seat:1,kind:s.kind,x:s.x,z:s.z,r:1.6})),!t.warning&&n.tick>=t.next){let{x:o,z:a}=s,l=lt(s,i),c=t.second?12:t.boss?8:5,h=Array.from({length:c},(d,u)=>l+(t.boss?(u+.5*(t.volley%2))*2*Math.PI/c:(u-2)*.32));t.warning={x:o,z:a,angles:h,until:n.tick+50}}if(t.warning&&n.tick>=t.warning.until){for(let o of t.warning.angles)Yr(n,t.warning,1,o,6.5,6);t.warning=null,t.volley++,t.next=n.tick+(t.second?t.hard?65:95:t.hard?120:155)}}}function s0(n,e,t){let{moon:i}=n.vault;if(i&&n.tick>=i.until){let[s,r]=n.actors,o=a=>We(i,a)<=i.r&&!$t(n,i,a);o(r)&&!r.dash&&!r.height&&(e[1]+=22,s.stats.damage+=22);for(let a of n.vault.mobs)o(a)&&aa(a,22);n.vault.rings.push({...i,won:!0,until:n.tick+19}),n.events.push({type:"moon",seat:0,kind:s.kind,x:i.x,z:i.z,r:i.r}),delete n.vault.moon}Yd(n,e,t,Yr),Gd(n)}var dn=(n,e,t,i,s,r,o,a={})=>({name:n,shape:e,wind:t,recovery:i,cooldown:s,damage:r,reach:o,...a}),$r=dn("\u95EA\u73B0","flash",0,8,230,0,4.4),yt={duelist:{name:"\u5251\u58EB",title:"\u8FC5\u65A9 \xB7 \u89C1\u62DB\u62C6\u62DB",hp:173,speed:6.25,hint:"\u67B6\u53CD\u80FD\u63A5\u4F4F\u5200\u5251\u3001\u53CD\u5C04\u98DE\u5F39\u3002\u770B\u89C1\u5730\u9762\u91D1\u7EB9\u5C31\u6362\u4F4D\uFF0C\u522B\u786C\u63A5\u3002\u7A81\u523A\u80FD\u6253\u5230\u7A7A\u4E2D\u3002",skills:{fire:dn("\u5FEB\u65A9","arc",7,11,39,12,2.95,{arc:1.14}),slash:dn("\u67B6\u53CD","guard",20,10,122,14,3.8),spell:dn("\u7A81\u523A","line",20,12,172,20,6.4,{width:1.02,travel:4.15,air:!0}),dash:$r}},breaker:{name:"\u5927\u5251\u58EB",title:"\u8DF3\u5288 \xB7 \u88C2\u5730\u538B\u5236",hp:214,speed:4.95,hint:"\u8DF3\u5288\u817E\u7A7A\u65F6\u80FD\u8D8A\u8FC7\u88C2\u5730\u548C\u843D\u661F\u3002\u88C2\u5730\u65E0\u6CD5\u67B6\u53CD\uFF0C\u843D\u70B9\u9501\u5B9A\u540E\u5C0F\u5FC3\u5BF9\u624B\u7ED5\u80CC\u3002",skills:{fire:dn("\u6A2A\u626B","arc",16,16,53,22,3.7,{arc:1.55}),slash:dn("\u8DF3\u5288","jump",27,18,221,24,2.7,{range:6.6,near:3.3,ground:!0}),spell:dn("\u88C2\u5730","arc",32,23,255,33,5.45,{arc:1.09,ground:!0}),dash:$r}},arcanist:{name:"\u6CD5\u5E08",title:"\u843D\u661F \xB7 \u5C01\u9501\u843D\u70B9",hp:148,speed:5.15,hint:"\u843D\u661F\u903C\u5BF9\u65B9\u4EA4\u95EA\u3002\u7B49\u5927\u5251\u58EB\u8D77\u8DF3\u65F6\u7528\u65A5\u73AF\u51FB\u843D\uFF0C\u5F39\u9053\u88AB\u67B6\u53CD\u540E\u8BB0\u5F97\u6A2A\u79FB\u3002",skills:{fire:dn("\u661F\u5F39","bolt",10,12,48,13,17.5,{air:!0}),slash:dn("\u65A5\u73AF","circle",7,12,175,13,4.35,{air:!0}),spell:dn("\u843D\u661F","target",37,8,270,29,3.35,{range:12,near:5.5,ground:!0}),dash:$r}},ranger:{name:"\u5F13\u7BAD\u624B",title:"\u8DC3\u5C04 \xB7 \u62C9\u5F00\u5C04\u7A0B",hp:162,speed:5.65,hint:"\u8DC3\u5C04\u5411\u540E\u817E\u7A7A\u3002\u7A7F\u6797\u7BAD\u80FD\u7A7F\u4E00\u5C42\u63A9\u4F53\uFF0C\u8D77\u624B\u524D\u534A\u6BB5\u53EF\u7528\u8DC3\u5C04\u64A4\u62DB\uFF0C\u4ECD\u6D88\u8017\u51B7\u5374\u3002",skills:{fire:dn("\u8F7B\u7BAD","bolt",8,11,44,12,18,{air:!0,speed:19}),slash:dn("\u8DC3\u5C04","bolt",20,10,185,12,15,{air:!0,speed:18,retreat:3.8}),spell:dn("\u7A7F\u6797\u7BAD","bolt",30,16,215,29,24,{air:!0,speed:24,pierce:!0}),dash:$r}},shade:{name:"\u523A\u5BA2",title:"\u7A7F\u5F71 \xB7 \u60E9\u7F5A\u80CC\u8EAB",hp:174,speed:6.55,hint:"\u7A7F\u5F71\u540E\u671D\u53CD\u65B9\u5411\u63A5\u80CC\u523A\u3002\u8D81\u5BF9\u65B9\u51FA\u62DB\u9501\u5411\u65F6\u80CC\u523A\uFF0C\u6B63\u9762\u4F24\u5BB3\u8F83\u4F4E\u3002\u7A7F\u5F71\u4E0D\u514D\u4F24\u3002",skills:{fire:dn("\u5203\u821E","arc",6,9,32,12,2.9,{arc:1.23}),slash:dn("\u7A7F\u5F71","cross",15,2,110,0,6.5,{beyond:1.55,near:4}),spell:dn("\u80CC\u523A","arc",14,10,132,17,3.1,{arc:.95,back:21}),dash:$r}},warden:{name:"\u76FE\u536B",title:"\u4E3E\u76FE \xB7 \u903C\u5899\u731B\u51FB",hp:217,speed:5.15,hint:"\u4E3E\u76FE\u9501\u5B9A\u6B63\u9762\uFF0C\u6321\u4F4F\u53EF\u63A5\u76FE\u51B2\u3002\u649E\u5899\u8FFD\u52A0\u4F24\u5BB3\uFF0C\u8FD8\u80FD\u6253\u65AD\u84C4\u529B\u4E2D\u7684\u5730\u9762\u6280\u3002",skills:{fire:dn("\u9524\u51FB","arc",12,14,44,18,3.25,{arc:1.32}),slash:dn("\u4E3E\u76FE","shield",39,10,170,0,1.68,{arc:Math.PI*65/180}),spell:dn("\u76FE\u51B2","line",20,16,178,20,6.15,{width:1.2,travel:4.5,shove:2.45,wall:12}),dash:$r}}},Qn=["fire","slash","spell","dash"];function ze(n,e=n.action?.key){return yt[n.kind]?.skills[e]}function Bi(n,e){return Math.cos(lt(n,e)-n.angle)<-.5}function ei(n,e){let t=ze(n);return t?.shape==="shield"&&n.action.age<t.wind&&Math.cos(n.action.angle-e)>=Math.cos(t.arc)}function ti(n){let e=ze(n),t=n.action;if(e?.pierce&&t.age<e.wind/2&&!n.cd.slash)return"slash";if(e?.shape==="shield"&&t.blocked&&!n.cd.spell)return"spell"}function xu(n,e=0){let t=n.action,i=ze(n),s=(t?.age??0)+e;return n.stun>e*Mt||n.dash>e*Mt?0:!t||s>=t.wind+t.recovery?1:i.shape==="target"&&s>=9?.86:s>=i.wind?.48:i.shape==="jump"||i.retreat||i.shape==="cross"?0:.26}function Rs(n){return!n.stun&&!n.dash&&!n.cd.dash&&(!n.action||n.action.age>n.action.wind)}function Dn(n,e,t,i,s=0){let r=We(n,i),o=lt(n,i)-e.angle;switch(t.shape){case"target":case"jump":return We(e.target,i)<=t.reach+s;case"arc":return r<=t.reach+s&&Math.cos(o)>=Math.cos(t.arc);case"line":return r*Math.cos(o)>=0&&r*Math.cos(o)<=t.reach+s&&Math.abs(r*Math.sin(o))<=t.width+s;default:return r<=t.reach+s}}function r0({event:n,hit:e,smash:t,idOf:i}){function s(u,f,g){f.stats.counters=(f.stats.counters??0)+1,n(u,g,f)}function r(u,f,g,x,p){let m=p??["dash","slash","spell","fire"].find(M=>g[M]&&!f.cd[M]);if(!m)return;let v=ze(f,m),T=g.aimPoints?.[m];T&&(f.angle=lt(f,T));let y=f.angle;if(f.cd[m]=v.cooldown/50,m==="dash"){f.action=null;let M=g.dashAngle??(g.x||g.z?Math.atan2(g.x||0,g.z||0):y),w=fn(u,f,M,v.reach);n(u,"dash",f,f,1,{angle:M,length:We(f,w)}),f.departure={x:f.x,z:f.z,tick:u.tick},f.dir=M,Object.assign(f,w),f.kx=f.kz=0,f.dash=v.recovery/50;return}let S=f.action=ss(u,f,v,m,y,T?We(f,T):g.distance??x,g.manual);p==="spell"&&(S.reprisal=!0),v.shape==="guard"&&(f.guard=v.wind/50,n(u,"ward",f)),m==="spell"&&f.stats.cast++,n(u,{fire:"throw",slash:"slash",spell:"cast"}[m],f,f,1,{action:m,reprisal:!!S.reprisal})}function o(u,f,g,x){for(let w of Qn)f.cd[w]=Math.max(0,Math.round(f.cd[w]*50-1)/50);for(let w of["dash","guard","hit","stun"])f[w]=Math.max(0,Math.round(f[w]*50-1)/50);f.cd.dash||delete f.departure,f.action&&++f.action.age>=f.action.wind+f.action.recovery&&(f.action=null);let p=ti(f);g.dash&&Rs(f)&&f.action?(Number.isFinite(g.angle)&&(f.angle=g.angle),r(u,f,g,x,"dash")):p&&g[p]&&!f.stun?(p==="slash"&&n(u,"feint",f),Number.isFinite(g.angle)&&(f.angle=g.angle),r(u,f,g,x,p)):!f.action&&!f.dash&&!f.stun&&(Number.isFinite(g.angle)&&(f.angle=g.angle),r(u,f,g,x));let m=f.action,v=ze(f);if(f.height=0,(v?.shape==="jump"||v?.retreat)&&m.age>=Ln-1&&m.age<=m.wind){let w=(m.age-Ln+1)/(m.wind-Ln+1),_=m.landing??m.target;f.x=m.from.x+(_.x-m.from.x)*w,f.z=m.from.z+(_.z-m.from.z)*w,f.height=m.age===m.wind?0:(v.retreat?1.25:2.15)*Math.sin(Math.PI*w),f.kx=f.kz=f.vx=f.vz=0;return}let T=g.x||0,y=g.z||0,S=xu(f),M=yt[f.kind].speed*S/Math.max(1,Math.hypot(T,y));f.vx=T*M+f.kx,f.vz=y*M+f.kz,f.kx*=.78,f.kz*=.78,f.x+=f.vx/50,f.z+=f.vz/50,Pn(f,.48)}function a(u,f,g){return!f.dash&&(!f.height||g.air)?!1:(s(u,f,f.dash?"evade":"vault"),!0)}function l(u,f){f.stats.parry++,f.guard=0,f.action=null,s(u,f,"parry")}function c(u,f,g){return ei(f,g)?(f.action.blocked=!0,s(u,f,"block"),!0):!1}function h(u,f,g,x,p,m,v){if(["guard","shield","cross"].includes(p.shape))return;if(p.shape==="bolt"){let w=x.angle,_=p.speed??15;n(u,"loose",f,f,1,{action:x.key,heavy:!!p.pierce}),u.shots.push({...nn(f,w,In),seat:f.seat,kind:p.speed?"arrow":"ray",id:i(u),vx:Math.sin(w)*_,vz:Math.cos(w)*_,r:pu(p),remaining:p.reach-In,...p.pierce?{pierce:!0}:{},damage:p.damage});return}let T=x.target??f;n(u,"swing",f,T,p.reach,{action:x.key,angle:x.angle});let y=Dn(f,x,p,g),S=y&&(x.target||!$t(u,f,g)),M=!1;if(u.vault&&f.seat===0)for(let w of u.vault.mobs)Dn(f,x,p,w,.32)&&(x.target||!$t(u,f,w))&&(aa(w,p.damage),M=!0);if(!S&&!M&&n(u,"miss",f,g,1,{reason:y?"cover":We(T,g)>p.reach?"range":"angle",key:x.key}),!S&&g.departure&&(g.dash||x.target&&g.departure.tick>=u.tick-x.age)&&Dn(f,x,p,g.departure)&&(x.target||!$t(u,f,g.departure))&&s(u,g,"evade"),S&&!a(u,g,p)){if(!p.ground&&p.shape!=="circle"&&c(u,g,lt(g,f))){x.stopped=!0;return}if(g.guard&&!p.ground&&p.shape!=="circle"){l(u,g);let w=ze(g,"slash");We(f,g)<=w.reach&&e(u,g,f,w.damage,lt(g,f),10,m,"riposte"),f.stun=.28}else{let w=p.shape==="circle",_=w&&g.height>0;_&&(g.action=null,g.height=0,g.stun=.36,s(u,f,"drop"));let A=p.back&&(x.flank||Bi(g,f));A&&n(u,"backstab",f,g),x.reprisal&&n(u,"reprisal",f,g);let R=!1;if(p.shove){ze(g)?.ground&&g.action.age<g.action.wind&&(g.action=null,s(u,f,"interrupt"));let L=lt(f,g),k=fn(u,g,L,p.shove);R=We(g,k)<p.shove-.025,x.stopAt=Math.max(0,We(f,k)-1.12),v.push([g,k]),R&&n(u,"slam",f,k)}e(u,f,g,p.damage+(_?8:0)+(A?p.back:0)+(R?p.wall:0),lt(T,g),p.shove?0:w?27:p.ground?14:5,m,p.shape)}}}function d(u,f){for(let p of u.actors)if(ze(p)?.back&&p.action.age===0){let m=u.actors[1-p.seat];p.action.flank=Bi(m,p)&&We(p,m)<=ze(p).reach}let g=u.actors.filter(p=>p.action&&p.action.age===p.action.wind),x=[];for(let p of g)h(u,p,u.actors[1-p.seat],p.action,ze(p),f,x);for(let p of g){let m=p.action,v=ze(p);v?.shape==="cross"?(n(u,"cross",p,p,1,{end:m.landing}),Object.assign(p,m.landing)):v?.shove&&!m.stopped&&!p.stun&&!x.some(([T])=>T===p)&&x.push([p,fn(u,p,m.angle,Math.min(m.stopAt??v.travel,v.travel))])}for(let p of g)ze(p)?.shape==="cross"&&!p.action.manual&&(p.angle=lt(p,u.actors[1-p.seat]),p.action.angle=p.angle);for(let p of g){let m=ze(p);if(!(!m||["bolt","guard","shield","cross"].includes(m.shape)))for(let v of u.obstacles)v.hp&&Dn(p,p.action,m,v,v.r*.7)&&(p.action.target||!$t(u,p,v))&&t(u,p,v,m.damage)}for(let p of g){let m=ze(p);m?.travel&&!m.shove&&!p.stun&&Object.assign(p,fn(u,p,p.action.angle,m.travel))}for(let[p,m]of x)Object.assign(p,m);for(let p of u.shots){let m=u.actors[p.seat],v=u.actors[1-p.seat],T=Math.atan2(p.vx,p.vz),y=Math.min(p.remaining,Math.hypot(p.vx,p.vz)*Mt),S=hr(u,p,T,y,p.r,p.pierce,p.passed,v);if(S.penetrated&&(u.vault&&p.seat===0&&mu(u.vault.mobs,p,T,S.penetrated.t),p.passed=S.penetrated.cover,p.pierce=!1,t(u,m,u.obstacles[p.passed],p.damage),p.damage-=9,n(u,"pierce",m,nn(p,T,S.penetrated.t))),u.vault&&p.seat===0&&mu(u.vault.mobs,p,T,S.length),Object.assign(p,nn(p,T,S.length)),p.remaining=S.edge?0:p.remaining-S.length,p.passed!=null&&We(p,u.obstacles[p.passed])>=u.obstacles[p.passed].r+p.r&&delete p.passed,S.end?.cover!=null){t(u,m,u.obstacles[S.end.cover],p.damage),n(u,"miss",m,p,1,{reason:"cover"}),p.remaining=0;continue}if(!S.end){p.remaining<=1e-8&&n(u,"miss",m,p,1,{reason:"flight"});continue}if(v.dash){s(u,v,"evade"),p.remaining=0;continue}if(c(u,v,T+Math.PI)){p.remaining=0;continue}if(v.guard){l(u,v),p.seat=v.seat,p.damage+=7,p.remaining=1044*Mt;let M=lt(p,m);p.vx=Math.sin(M)*18,p.vz=Math.cos(M)*18}else{if(p.kind==="orb"&&v.seat===0){if(v.lastOrbWave===p.wave){p.remaining=0;continue}v.lastOrbWave=p.wave}p.pierce===!1&&n(u,"through",m,v),e(u,m,v,p.damage,T,5,f,"bolt"),p.remaining=0}}u.shots=u.shots.filter(p=>p.remaining>1e-8)}return{move:o,resolve:d}}var as={guild:{title:"\u8FC7\u4E24\u62DB",subtitle:"Wanna Duel?",badge:"\u51B3\u6597",atlas:"guild.webp",extraAtlas:"guild-extra.webp",ids:Object.keys(yt),route:["duelist","breaker","arcanist","ranger","warden","shade"],colors:["#158e8c","#b14422","#8456bb","#287649","#882539","#2f628e"]},classic:{title:"\u98CE\u5207",subtitle:"KAZEKIRI\u3000 /\u3000 SHINOBI DUEL",badge:"\u5FCD\u51B3",atlas:"roster.webp",ids:["ember","tide","gale"],route:["ember","gale","tide"],colors:["#a64429","#268289","#a78032"]},echo:{title:"\u8680\u754C",subtitle:"ECLIPSE\u3000 /\u3000 RITUAL DUEL",badge:"\u672F\u6218",atlas:"echo.webp",ids:["prism","forge","flock"],route:["forge","flock","prism"],colors:["#652c7e","#b13d18","#167361"]}};function o0(n,e){let t=e?.split(",").slice(2,4);return t?.length===2&&Object.values(as).find(i=>t.every(s=>i.ids.includes(s)))||(Object.hasOwn(as,n)?as[n]:as.guild)}var en={...yt,ember:{name:"\u8D64\u70EC",element:"\u706B",title:"\u71C3\u70E7\u5C01\u8DEF",spell:"\u71CE\u539F",ult:"\u70EC\u96E8",hint:"\u706B\u7403\u70B8\u5F00\u540E\u7559\u4E0B\u5730\u706B\u3002\u7528\u70C8\u7130\u5C01\u8DEF\uFF0C\u518D\u7528\u624B\u91CC\u5251\u5C01\u4F4F\u51FA\u53E3\u3002",finish:"\u4E09\u5904\u843D\u706B\u8FFD\u51FB\u76EE\u6807\u9644\u8FD1\uFF0C\u843D\u5730\u524D\u6709\u7EA2\u5708\u9884\u8B66\u3002",hp:136,speed:5.3,cd:4.8},tide:{name:"\u6C50\u767D",element:"\u6C34",title:"\u5FA1\u6C34\u53CD\u51FB",spell:"\u65AD\u6F6E",ult:"\u56DE\u6F9C",hint:"\u6C34\u6D6A\u53EF\u4EE5\u622A\u4E0B\u624B\u91CC\u5251\u3002\u79EF\u6C34\u8BA9\u654C\u4EBA\u51CF\u901F\uFF0C\u4E5F\u4F1A\u6251\u706D\u5730\u706B\u3002",finish:"\u516B\u9053\u8F7B\u6D6A\u51FB\u9000\u654C\u4EBA\uFF0C\u6062\u590D 8 \u70B9\u751F\u547D\u3002",hp:114,speed:5.6,cd:4.1},gale:{name:"\u5C9A\u7B20",element:"\u98CE",title:"\u7275\u5F15\u7A81\u88AD",spell:"\u65CB\u5203",ult:"\u98CE\u773C",hint:"\u4E09\u9053\u98CE\u5203\u80FD\u5207\u5F00\u6C34\u6D6A\uFF0C\u649E\u4E0A\u8FB9\u754C\u4F1A\u53CD\u5F39\u4E00\u6B21\u3002",finish:"\u5728\u7784\u51C6\u5904\u5524\u8D77\u98CE\u773C\uFF0C\u505C\u6B62\u7275\u5F15\u540E\u7206\u88C2\uFF0C\u8D8A\u9760\u4E2D\u5FC3\u4F24\u5BB3\u8D8A\u9AD8\u3002",hp:128,speed:6,cd:4.4},prism:{name:"\u66DC\u8861",weapon:{shot:"ray",fire:"\u6676\u67AA",period:.61,reach:3.5,arc:1.08,strike:13,push:16,cycle:.66,recall:"\u8DC3\u8FC1",reload:3.5},tactic:"\u6676\u67AA\u843D\u7A7A\u7559\u4E0B\u661F\u951A\uFF0C\u8DC3\u8FC1\u53EF\u8F6C\u79FB\u5230\u6700\u65B0\u7684\u951A\u70B9\u3002\u661F\u6756\u80FD\u628A\u8FD1\u654C\u51FB\u9000\u3002",element:"\u661F",title:"\u6298\u5149\u63A7\u573A",spell:"\u5F15\u661F\u76D8",ult:"\u8D2F\u65E5\u8F68",hint:"\u661F\u76D8\u7275\u5F15\u76EE\u6807\u5E76\u5438\u6536\u654C\u65B9\u666E\u653B\u5F39\uFF0C\u968F\u540E\u5F15\u7206\u3002",finish:"\u91D1\u7EBF\u84C4\u529B\u540E\u8D2F\u7A7F\u6218\u573A\u3002\u4FA7\u79FB\u8EB2\u907F\uFF0C\u63A9\u4F53\u80FD\u6321\u4E0B\u8FD9\u4E00\u51FB\u3002",melee:"\u661F\u6756",hp:120,speed:5.35,cd:4.6},forge:{name:"\u7089\u94E0",weapon:{shot:"slug",fire:"\u7206\u94F3",period:.58,reach:2.75,arc:1.42,strike:14,push:6,cycle:.48,recall:"\u6CC4\u538B",reload:3.8},tactic:"\u8FD1\u8DDD\u79BB\u7206\u94F3\u6216\u62F3\u51FB\u547D\u4E2D\u79EF\u70ED\u3002\u6EE1\u4E24\u683C\u53EF\u6CC4\u538B\u9707\u9000\u654C\u4EBA\uFF0C\u94F3\u62F3\u540E\u63A5\u94C1\u62F3\u6253\u91CD\u51FB\u3002",element:"\u94F8",title:"\u7A81\u88AD\u8FDE\u62F3",spell:"\u94F3\u62F3",ult:"\u7194\u57CE\u9707",hint:"\u5411\u524D\u51B2\u62F3\u3002\u547D\u4E2D\u540E 0.7 \u79D2\u5185\u63A5\u8FD1\u6218\uFF0C\u89E6\u53D1\u91CD\u51FB\u3002",finish:"\u811A\u4E0B\u9707\u6CE2\u80FD\u9707\u788E\u63A9\u4F53\u3002\u5F39\u53CD\u51B2\u62F3\uFF0C\u6216\u64A4\u51FA\u9707\u5708\u3002",melee:"\u94C1\u62F3",hp:132,speed:5.75,cd:3.6},flock:{name:"\u7EB8\u9E22",weapon:{shot:"feather",fire:"\u53CC\u7FBD",period:.58,reach:2.55,arc:1.67,strike:11,push:5,cycle:.44,recall:"\u5B75\u5316",reload:3.2},tactic:"\u53CC\u7FBD\u4ECE\u4E24\u4FA7\u4EA4\u6C47\u3002\u547D\u4E2D\u9644\u7FBD\u5370\uFF0C\u7EB8\u9E64\u53EF\u7834\u5370\u8FFD\u52A0\u4F24\u5BB3\u3002\u843D\u7A7A\u53EF\u5B75\u5316\u7EB8\u5DE2\u3002",element:"\u7FBD",title:"\u53CC\u7FFC\u5939\u51FB",spell:"\u6298\u7FFC",ult:"\u56DB\u65B9\u9E64\u9635",hint:"\u4ECE\u4E24\u7FFC\u653E\u51FA\u7EB8\u9E64\uFF0C\u98DE\u884C\u65B9\u5411\u5728\u51FA\u5DE2\u65F6\u9501\u5B9A\u3002",finish:"\u56DB\u5EA7\u7EB8\u5DE2\u4EA4\u66FF\u51FA\u51FB\u3002\u8FD1\u6218\u53EF\u62C6\u5DE2\uFF0C\u5F39\u53CD\u80FD\u628A\u7EB8\u9E64\u6253\u56DE\u3002",melee:"\u53CC\u523A",hp:127,speed:5.6,cd:4.3}};var ca=new Set(["lens","rail","hammer","nest"]),a0=new Set([...ca,"punch","echo"]),ur=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),la=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),l0=(n,e,t)=>Math.abs((n.x-e.x)*Math.cos(t)-(n.z-e.z)*Math.sin(t)),c0=(n,e,t)=>(n.x-e.x)*Math.sin(t)+(n.z-e.z)*Math.cos(t);function kl(n,e){if(n.kind!=="rail")return ur(n,e)<n.r;let t=c0(e,n,n.angle);return t>=0&&t<=n.length&&l0(e,n,n.angle)<n.r}function _u(n,e,t,i){let s=i,r;for(let o of n.obstacles){let a=c0(o,e,t),l=l0(o,e,t);if(o.hp<=0||l>=o.r||a<0)continue;let c=a-Math.sqrt(o.r*o.r-l*l);c<s&&(s=c,r=o)}return{length:s,wall:r}}function h0({event:n,zone:e,vec:t,hit:i,smash:s,parry:r,idOf:o}){function a(u,f,g,x){let p=f.angle;switch(f.kind){case"prism":if(x){let m=e(u,f,"rail",f,1.9,.52);m.angle=p,m.length=_u(u,f,p,26).length}else e(u,f,"lens",g,3,.66);break;case"forge":x?e(u,f,"hammer",f,4.65,.62):(f.attack=.34,f.lock=.31,f.fist=!0,f.kx+=Math.sin(p)*45,f.kz+=Math.cos(p)*45,n(u,"punch",f,f,3));break;case"flock":{let m=x?4:2;for(let v=0;v<m;v++){let T=p+Math.PI*(x?.25+v*.5:.5+v),y=t(x?g:f,T,x?5.3:3.1),S=e(u,f,"nest",y,.85,(x?.46:.36)+v*.24);S.angle=la(S,g),S.damage=x?13:11}break}default:return!1}return!0}function l(u,f,g,x){if(!f.fist||f.attack>.17||(f.fist=!1,f.stun||f.dash))return;let{wall:p}=_u(u,f,f.angle,3.05),m=ur(f,g);if(p&&(!c(f,g)||ur(f,p)-p.r<m)){s(u,f,p,38);return}if(!(!c(f,g)||m>3.05||g.dash)){if(g.guard){r(u,g),f.stun=.35;return}i(u,f,g,17,f.angle,3,x,"punch"),f.comboUntil=u.tick+35,f.cd.slash=0}}function c(u,f){return Math.cos(u.angle-la(u,f))>.5}function h(u,f,g){for(let x of u.zones)x.kind==="nest"&&x.seat!==f.seat&&x.life>0&&g(x)&&(x.life=0,n(u,"break",f,x,.85,{source:"nest"}))}function d(u,f,g,x,p){if(f.kind==="lens"){let m=ur(f,x);if(m<f.r&&!x.dash&&f.life>.24){let v=la(x,f),T=Math.min(1,m*2);x.kx+=Math.sin(v)*T,x.kz+=Math.cos(v)*T}}if(!(f.life>0)){if(f.kind==="nest"){let m=Math.min(ur(f,x)/17*.65,.2),v=la(f,{x:x.x+Math.max(-6,Math.min(6,x.vx))*m,z:x.z+Math.max(-6,Math.min(6,x.vz))*m});u.shots.push({id:o(u),x:f.x,z:f.z,seat:g.seat,kind:"crane",r:.48,life:1.52,damage:f.damage,vx:Math.sin(v)*17,vz:Math.cos(v)*17})}else{let m=la(f,x);if(kl(f,x)&&i(u,g,x,{lens:17,rail:32,hammer:Math.round(30-12*ur(f,x)/f.r)}[f.kind],f.kind==="rail"?f.angle:m,12,p,f.kind),f.kind==="rail"){let{wall:v}=_u(u,f,f.angle,f.length+.01);v&&s(u,g,v,40)}if(f.kind==="hammer")for(let v of u.obstacles)v.hp>0&&ur(f,v)<f.r+v.r&&s(u,g,v,45)}n(u,f.kind,g,f,f.r,{angle:f.angle??g.angle,length:f.length})}}return{cast:a,punch:l,cut:h,step:d}}var Jt=Mt,Mu=60,Jr=["\u67AB\u5EAD","\u6708\u6E21","\u96EA\u89C1","\u5929\u9645"],pr=[["fire","\u624B\u91CC\u5251",.5],["slash","\u62D4\u5200",.64],["guard","\u5F39\u53CD",1.85],["dash","\u95EA\u6B65",1.55],["spell","\u5FCD\u672F",0],["ult","\u5965\u4E49",0],["recall","\u56DE\u5203",2.4]],ua=(n,e,t)=>Math.min(t,Math.max(e,n)),Gt=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),ni=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),Bl=n=>[Math.sin(n),Math.cos(n)],Is=(n,e,t)=>({x:n.x+Math.sin(e)*t,z:n.z+Math.cos(e)*t}),s1=(n,e)=>Math.abs(Math.atan2(Math.sin(n-e),Math.cos(n-e))),Kr=n=>++n.serial,u0=r0({event:Ht,hit:dr,smash:jr,idOf:Kr}),da=h0({event:Ht,zone:fr,vec:Is,hit:dr,smash:jr,parry:zl,idOf:Kr});function d0(n=["ember","tide"],e=0){if(!Array.isArray(n)||n.length!==2||n.some(s=>typeof s!="string"||!Object.hasOwn(en,s))||!!yt[n[0]]!=!!yt[n[1]]||!Number.isInteger(e)||!Jr[e])throw Error("\u65E0\u6548\u7684\u6D41\u6D3E\u6216\u573A\u5730");let i=[[[4.6,3.15],[4.6,-3.15]],[[6,-2],[2.1,3.8],[.1,-.1]],[[7.6,3.4],[3,1.9],[3,-4.3]],[[5.7,2.8],[4.1,-3.45],[0,0]]][e].flatMap(([s,r])=>(s<1?[0]:[-1,1]).map(o=>({x:o*s,z:o*r,r:.89,hp:36,maxHp:36})));return{tick:0,serial:0,variant:e,obstacles:i,shots:[],marks:[],zones:[],events:[],pickup:null,result:null,actors:n.map((s,r)=>({kind:s,...yt[s]?{action:null,height:0}:{},seat:r,x:r?8.9:-8.9,z:r?-1:1,vx:0,vz:0,kx:0,kz:0,angle:r?-Math.PI/2:Math.PI/2,hp:en[s].hp,maxHp:en[s].hp,energy:18,volley:0,cd:Object.fromEntries(pr.map(([o])=>[o,0])),hit:0,dash:0,guard:0,attack:0,cast:0,stun:0,slow:0,lock:0,stats:{damage:0,parry:0,hit:0,cast:0,heal:0}}))}}function Ht(n,e,t,i=t,s=1,r={}){n.events.push({type:e,seat:t.seat,kind:t.kind,x:i.x,z:i.z,angle:t.angle,r:s,...r})}function Ol(n,e,t){let i=Gt(n,e);if(i>=t)return;let s=i?ni(e,n):n.seat?-Math.PI/2:Math.PI/2;Object.assign(n,Is(e,s,t)),Pn(n,.48)}function fa(n,e,t){let i=Math.min(t,e.maxHp-e.hp);e.hp+=i,e.stats.heal+=i,Ht(n,"heal",e,e,1,{amount:i})}function pa(n,e){n.energy=Math.min(100,n.energy+e)}function jr(n,e,t,i){t.hp<=0||(t.hp=Math.max(0,t.hp-i),Ht(n,t.hp?"hit":"break",e,t,t.hp?.5:1.7))}function fr(n,e,t,i,s,r){let o={id:Kr(n),kind:t,seat:e.seat,x:i.x,z:i.z,r:s,life:r,maxLife:r};if(Pn(o,0),t==="pool"||t==="fire"){let a=t==="pool"?"fire":"pool";if(n.zones.some(c=>c.life>0&&c.kind===a&&Gt(c,o)<c.r+o.r*.7)){for(let c of n.zones)c.kind===a&&Gt(c,o)<c.r+o.r*.7&&(c.life=0);if(Ht(n,"steam",e,o,2),t==="fire")return}}return n.zones.push(o),o}var r1={ray:[21,.3,11,1.2],slug:[14,.52,12,.61],feather:[16,.24,10,1.55],steel:[16,.32,9,1.55],fire:[12,.65,19,1.35],wave:[13,.95,15,1.3],wind:[15,.49,10,1.35]},p0=new Set(["steel","ray","slug","feather"]);function ha(n,e,t,i,s=!1){let[r,o,a,l]=r1[t],[c,h]=Bl(i);n.shots.push({id:Kr(n),seat:e.seat,kind:t,...Is(e,i,.42),vx:c*r,vz:h*r,r:o,damage:s?8:a,ripple:s,life:l,ricochet:t==="wind"?1:0})}function o1(n,e,t){for(let c in e.cd)e.cd[c]=Math.max(0,e.cd[c]-Jt);for(let c of["guard","hit","attack","cast","stun","dash","slow","lock","volley"])e[c]=Math.max(0,e[c]-Jt);pa(e,Jt*1.5);let i=t.x||0,s=t.z||0,r=Math.max(1,Math.hypot(i,s));!e.stun&&!e.dash&&(Number.isFinite(t.angle)&&!e.attack&&(e.angle=t.angle),t.dash&&!e.cd.dash&&(e.dash=.16,e.cd.dash=1.55,e.guard=0,e.lock=.16,e.dir=i||s?Math.atan2(i,s):e.angle,Ht(n,"dash",e,e,1,{angle:e.dir})));let o=en[e.kind].speed*(e.stun?.1:e.slow?.52:e.guard?.68:e.attack?.65:1),[a,l]=Bl(e.dir??e.angle);e.vx=e.dash?a*21:i*o/r+e.kx,e.vz=e.dash?l*21:s*o/r+e.kz,e.kx*=.78,e.kz*=.78,e.x+=e.vx*Jt,e.z+=e.vz*Jt,Pn(e,.48)}function a1(n,e,t,i){if(e.stun||e.dash||e.guard)return;let s=en[e.kind];if(t.guard&&!e.cd.guard&&!e.attack){e.guard=.32,e.rewarded=!1,e.guardStart=n.tick,e.cd.guard=1.85,Ht(n,"ward",e);return}if(!e.lock){if(t.ult&&e.energy>=100){e.energy=0,e.cast=.36,e.lock=.32;let r=Is(e,e.angle,ua(t.distance??Gt(e,i),1,13));if(Ht(n,"ultimate",e,e,3),da.cast(n,e,r,!0))return;if(e.kind==="ember"){let o=Kr(n);for(let a=-1;a<=1;a++){let l=fr(n,e,"warning",Is(r,e.angle+Math.PI/2,3*a),2.45,.78+a*.14);l.castId=o}}else if(e.kind==="tide"){fa(n,e,8);for(let o=0;o<8;o++)ha(n,e,"wave",e.angle+Math.PI*o/4,!0)}else fr(n,e,"vortex",r,4.35,1.6)}else if(t.spell&&!e.cd.spell){if(e.cd.spell=s.cd,e.cast=.36,e.lock=.24,e.stats.cast++,Ht(n,"cast",e,e,1.5),da.cast(n,e,Is(e,e.angle,ua(t.distance??Gt(e,i),1,12)),!1))return;if(e.kind==="gale")for(let r of[-.27,0,.27])ha(n,e,"wind",e.angle+r);else ha(n,e,e.kind==="ember"?"fire":"wave",e.angle)}else if(t.slash&&!e.cd.slash)e.attack=.24,e.cd.slash=s.weapon?.cycle??.64,e.lock=.23,e.swing=!0,Ht(n,"slash",e,e,s.weapon?.reach??2.8);else if(t.fire&&!e.cd.fire){if(s.weapon?.shot==="feather"){let r=Is(e,e.angle,ua(t.distance??Gt(e,i),2,15));for(let o of[-1,1]){let a=Is(e,e.angle+o*Math.PI/2,.66);Pn(a,.32),ha(n,{...a,seat:e.seat},"feather",ni(a,r))}}else ha(n,e,s.weapon?.shot??"steel",e.angle);e.cd.fire=s.weapon?.period??.5,e.cast=.2,e.lock=.115,Ht(n,"throw",e)}}}function dr(n,e,t,i,s,r,o,a){t.dash>0||(e.charms&&(i+=Kd(e,t)),n.vault?.boon==="kiln"&&e.seat===0&&(i+=4),o[t.seat]+=i,e.stats.damage+=i,e.kind==="forge"&&["punch","blade","slug"].includes(a)&&(e.heat=Math.min(2,(e.heat??0)+1)),e.stats.hit++,pa(e,i*.85),pa(t,i*.56),t.hit=.18,t.kx+=Math.sin(s)*r,t.kz+=Math.cos(s)*r,Ht(n,"hit",e,t,i>13?1.5:.85,{amount:i,target:t.seat,source:a}))}function zl(n,e){n.actors[1-e.seat].kind==="flock"&&(n.actors[1-e.seat].featherUntil=0),!e.rewarded&&(e.rewarded=!0,e.stats.parry++,pa(e,18),e.cd.dash=0,Ht(n,"parry",e,e,1.7))}function l1(n,e,t,i){if(!e.swing||e.attack>.17)return;e.swing=!1;let s=en[e.kind].weapon,r=c=>Gt(e,c)<(s?.reach??2.9)&&s1(e.angle,ni(e,c))<(s?.arc??1.35);da.cut(n,e,r);let o=n.obstacles.filter(c=>c.hp>0&&r(c)),a=o.some(c=>Gt(e,c)<Gt(e,t)&&Math.abs(Math.sin(ni(e,t)-ni(e,c)))*Gt(e,c)<c.r);for(let c of o)jr(n,e,c,23);if(!r(t)||a||t.dash)return;if(t.guard){zl(n,t),e.stun=.35;return}let l=e.comboUntil>=n.tick;l&&(e.comboUntil=0,Ht(n,"echo",e,t,2.1)),dr(n,e,t,l?25:s?.strike??16,ni(e,t),l?17:s?.push??11,i,"blade")}function yu(n,e,t){e.kind==="fire"?(fr(n,t,"fire",e,1.95,3.1),Ht(n,"blast",t,e,1.95)):e.kind==="wave"&&!e.ripple&&fr(n,t,"pool",e,2.25,3.5)}function vu(n,e){if(e.returning||!p0.has(e.kind))return;let t=n.actors[e.seat].kind;if(t==="forge")return;let i=n.marks.filter(r=>r.seat===e.seat);i.length>=(t==="prism"?1:2)&&n.marks.splice(n.marks.indexOf(i[0]),1);let s={x:e.x-e.vx*Jt,z:e.z-e.vz*Jt};Pn(s,.35),n.marks.push({...s,seat:e.seat,life:4})}function bu(n,e){return e.cd.recall?!1:e.kind==="forge"?e.heat===2:e.kind==="prism"?!!m0(n,e):n.marks.some(t=>t.seat===e.seat)}function m0(n,e){let t=n.marks.find(s=>s.seat===e.seat);if(!t)return null;let i={x:t.x,z:t.z};Pn(i,.48);for(let s of n.obstacles)s.hp>0&&Ol(i,s,s.r+.48);return Gt(i,n.actors[1-e.seat])<1.12?null:i}function c1(n,e,t){let i=en[e.kind].weapon;if(i){if(e.stun||e.guard||e.dash||e.lock||!bu(n,e))return;let r=n.marks.filter(a=>a.seat===e.seat),o=n.actors[1-e.seat];if(e.kind==="prism")Ht(n,"shift",e,e,1.1),Object.assign(e,m0(n,e)),e.kx=e.kz=0,Ht(n,"shift",e,e,1.1);else if(e.kind==="forge"){e.heat=0,Ht(n,"vent",e,e,3.9),Gt(e,o)<3.9&&!o.dash&&(o.guard?zl(n,o):dr(n,e,o,13,ni(e,o),18,t,"vent"));for(let a of n.obstacles)Gt(e,a)<3.9&&jr(n,e,a,18)}else for(let[a,l]of r.entries()){let c=fr(n,e,"nest",l,.85,.32+.22*a);c.angle=ni(l,o),c.damage=11}e.cd.recall=i.reload,e.lock=.14,e.cast=.24,n.marks=n.marks.filter(a=>a.seat!==e.seat),Ht(n,"recall",e);return}let s=n.marks.filter(r=>r.seat===e.seat);if(!(!s.length||e.stun||e.cd.recall)){n.marks=n.marks.filter(r=>r.seat!==e.seat),e.cd.recall=2.4;for(let r of s){let[o,a]=Bl(ni(r,e));n.shots.push({id:Kr(n),seat:e.seat,kind:"steel",x:r.x,z:r.z,vx:o*20,vz:a*20,r:.36,damage:13,life:Gt(r,e)/20+.02,returning:!0})}Ht(n,"recall",e)}}function h1(n,e){for(let t of n.shots)t.x+=t.vx*Jt,t.z+=t.vz*Jt,t.life-=Jt;for(let t of n.shots)if(!(t.life<=0||t.kind!=="wind"))for(let i of n.shots)i.seat===t.seat||i.life<=0||i.kind!=="wave"||Gt(t,i)>t.r+i.r||(i.life=0,Ht(n,"steam",n.actors[t.seat],i,1.4));for(let t of n.shots)if(t.kind==="wave"&&t.life>0){for(let i of n.shots)i.seat===t.seat||i.life<=0||Gt(t,i)>t.r+i.r||(i.kind==="fire"||i.kind==="steel")&&(i.life=0,Ht(n,"steam",n.actors[t.seat],i,1.4));for(let i of n.zones)i.kind==="fire"&&i.life>0&&Gt(i,t)<i.r+t.r&&(i.life=0,Ht(n,"steam",n.actors[t.seat],i,i.r))}for(let t of n.shots){if(t.life<=0){t.life<0&&vu(n,t);continue}let i=n.actors[t.seat],s=n.actors[1-t.seat],r=Math.abs(t.x)>ln[0]-t.r,o=Math.abs(t.z)>ln[1]-t.r;if(r||o){if(t.ricochet){r&&(t.vx*=-1),o&&(t.vz*=-1),Pn(t,t.r),t.ricochet--;continue}vu(n,t),t.life=0,yu(n,t,i);continue}let a=n.obstacles.find(l=>l.hp>0&&Gt(t,l)<l.r+t.r*.7);if(a){jr(n,i,a,t.damage),vu(n,t),t.life=0,yu(n,t,i);continue}if(Gt(t,s)<.55+t.r&&!s.dash)if(s.guard){if(t.lastGuard&&t.lastGuard[s.seat]===s.guardStart){t.life=0;continue}t.lastGuard??=[],t.lastGuard[s.seat]=s.guardStart,zl(n,s),t.seat=s.seat,t.returning=!1;let[l,c]=Bl(ni(s,i)),h=Math.min(24,Math.hypot(t.vx,t.vz)*1.25);t.vx=l*h,t.vz=c*h,t.damage=Math.min(24,t.damage+3),t.life=1.5}else{if(!s.volley){let l=t.kind==="crane"&&i.kind==="flock"&&i.featherUntil>=n.tick;l&&(i.featherUntil=0,Ht(n,"plume",i,s,1.6)),t.kind==="feather"&&i.kind==="flock"&&(i.featherUntil=n.tick+90),dr(n,i,s,t.damage+(l?7:0),Math.atan2(t.vx,t.vz),t.kind==="wave"?10:4,e,t.kind),s.volley=.18}t.life=0,yu(n,t,i)}}n.shots=n.shots.filter(t=>t.life>0)}function u1(n,e){for(let t of n.zones.slice()){if(t.life<=0)continue;t.life-=Jt;let i=n.actors[t.seat],s=n.actors[1-t.seat];if(ca.has(t.kind)){da.step(n,t,i,s,e);continue}let r=Gt(t,s),o=ni(s,t);if(r<t.r&&!s.dash&&(t.kind==="fire"&&n.tick%15===0&&!s.burned&&(dr(n,i,s,3,0,0,e,"fire"),s.burned=!0),t.kind==="pool"&&(s.slow=.32),t.kind==="vortex"&&t.life>.38&&Math.round((t.maxLife-t.life)/Jt)%20===1)){let a=Math.min(21,r*9);s.kx+=Math.sin(o+.24)*a,s.kz+=Math.cos(o+.24)*a}if(t.life<=0&&(t.kind==="warning"||t.kind==="vortex")){r<t.r&&!s.dash&&(t.kind==="vortex"||s.lastRain!==t.castId)&&(t.kind==="warning"&&(s.lastRain=t.castId),dr(n,i,s,t.kind==="warning"?28:Math.round(32-15*r/t.r),o+Math.PI,14,e,t.kind));for(let a of n.obstacles)Gt(t,a)<a.r+t.r&&jr(n,i,a,40);Ht(n,"blast",i,t,t.r),t.kind==="warning"&&fr(n,i,"fire",t,t.r,2.8)}}n.zones=n.zones.filter(t=>t.life>0)}function ma(n,e){if(n.result)return;n.tick++,n.events=[];let t=[0,0],[i,s]=n.actors;Gt(i,s)>1e-6&&(n.approach=ni(i,s));let r=!!yt[i.kind];if(r){let o=Gt(i,s);n.actors.forEach((a,l)=>u0.move(n,a,e[l],o))}else n.actors.forEach((o,a)=>o1(n,o,e[a]));f0(n,i,s),r?(i.charms?.includes("tide")&&n.events.some(o=>o.type==="dash"&&o.seat===0)&&fa(n,i,18),n.vault&&i0(n,fa),u0.resolve(n,t),n.vault&&s0(n,t,fa),f0(n,i,s)):f1(n,e,t),d1(n,t,i,s)}function f0(n,e,t){if(e.height||t.height){for(let i of n.actors)if(!i.height)for(let s of n.obstacles)s.hp>0&&Ol(i,s,s.r+.48);return}for(let i=0;i<5;i++){for(let f of n.actors)for(let g of n.obstacles)g.hp>0&&Ol(f,g,g.r+.48);let s=Gt(e,t);if(e.dash||t.dash||s>=1.12-1e-6)break;let r=s<1e-6?n.approach??Math.PI/2:ni(e,t),o={x:(e.x+t.x)/2,z:(e.z+t.z)/2},a=Math.sin(r)*.56,l=Math.cos(r)*.56,c=ln[0]-.48-Math.abs(a),h=ln[1]-.48-Math.abs(l),d=ua(o.x,-c,c),u=ua(o.z,-h,h);e.x=d-a,e.z=u-l,t.x=d+a,t.z=u+l}for(let i of n.actors)for(let s of n.obstacles)s.hp>0&&Ol(i,s,s.r+.48)}function f1(n,e,t){let[i,s]=n.actors;n.marks=n.marks.filter(r=>(r.life-=Jt)>0),n.actors.forEach((r,o)=>{e[o].recall&&c1(n,r,t),a1(n,r,e[o],n.actors[1-o])}),n.actors.forEach((r,o)=>{da.punch(n,r,n.actors[1-o],t),l1(n,r,n.actors[1-o],t)}),n.zones.some(r=>r.kind==="lens")&&(n.shots=n.shots.filter(r=>!p0.has(r.kind)||!n.zones.some(o=>o.kind==="lens"&&o.seat!==r.seat&&Gt(r,o)<=o.r))),h1(n,t),i.burned=s.burned=!1,u1(n,t)}function d1(n,e,t,i){if(n.tick%550===0&&(n.pickup={x:0,z:n.variant===1||n.variant===3?n.tick/550%2?3:-3:0}),n.pickup){let s=n.actors.map(r=>Gt(r,n.pickup)<1.08);if(s[0]!==s[1]){let r=s[0]?t:i;fa(n,r,10),pa(r,20),n.pickup=null}}for(let s=0;s<2;s++){let r=n.actors[s];r.hp=Math.max(0,r.hp-e[s]),r.hp||Ht(n,"ko",r,r,2.4)}if(!t.hp||!i.hp||n.tick>=Mu/Jt){let s=t.hp*i.maxHp-i.hp*t.maxHp;n.result={winner:s===0?null:s>0?0:1,reason:t.hp*i.hp?"time":"ko"}}}function g0(n,e,t,i){let[s,r]=n.actors;if(s.kind!=="breaker"||r.kind!=="duelist")return null;let[o,a,l,c]=t,h=We(s,r),d=r.action,u=ze(r),f=d&&d.age<d.wind&&Dn(r,d,u,s)&&!$t(n,r,s);return s.stun?{text:"\u521A\u88AB\u67B6\u53CD \xB7 \u770B\u89C1\u62A4\u5708\u5148\u505C\u624B"}:f&&u.shape==="line"?Rs(s)?{text:"\u7A81\u523A\u80FD\u5BF9\u7A7A \xB7 \u6307\u5411\u4FA7\u9762\u6309"+c+"\u95EA\u5F00"}:{text:"\u79BB\u5F00\u76F4\u7EBF \xB7 "+(i?"\u53F3\u952E\u70B9\u5411\u4E24\u4FA7":"\u6A2A\u5411\u8D70\u4F4D")+"\uFF0C\u522B\u76F4\u7740\u8DF3"}:s.action?s.height?{text:"\u843D\u5730\u540E\u522B\u6025\u7740\u8865\u5200 \xB7 \u5148\u770B\u5251\u58EB\u662F\u5426\u67B6\u53CD"}:s.action.age<s.action.wind?{text:ze(s).name+"\u8D77\u624B\u4E2D \xB7 \u65B9\u5411\u5DF2\u56FA\u5B9A"}:{text:Rs(s)?"\u6536\u62DB\u53EF\u4EE5\u95EA\u73B0 \xB7 \u6307\u5411\u5B89\u5168\u5904\u518D\u6309"+c:"\u6536\u62DB\u65F6\u7EE7\u7EED\u8D70\u4F4D"}:r.guard?!s.cd.spell&&h<=ze(s,"spell").reach&&!$t(n,s,r)?{key:"spell",text:"\u62A4\u5708\u80FD\u53CD\u6A2A\u626B \xB7 \u5BF9\u51C6\u5251\u58EB\u6309"+l+"\u88C2\u5730"}:s.cd.slash?{text:"\u5BF9\u65B9\u6B63\u5728\u67B6\u53CD \xB7 \u7B49\u62A4\u5708\u6D88\u5931\u518D\u6325\u5251"}:{key:"slash",text:"\u8DF3\u5288\u4E0D\u6015\u67B6\u53CD \xB7 \u7784\u51C6\u843D\u70B9\u6309"+a}:$t(n,s,r)?!s.cd.slash&&h<ze(s,"slash").range+1?{key:"slash",text:"\u63A9\u4F53\u6321\u4F4F\u6A2A\u626B \xB7 \u6307\u5411\u53E6\u4E00\u4FA7\u6309"+a+"\u8D8A\u8FC7"}:{text:"\u63A9\u4F53\u6321\u4F4F\u53BB\u8DEF \xB7 "+(i?"\u53F3\u952E\u70B9\u5230\u67F1\u5B50\u4FA7\u9762":"\u4ECE\u4FA7\u9762\u9760\u8FD1")}:f&&u.shape==="arc"&&!s.cd.slash&&d.wind-d.age>=6?{key:"slash",text:"\u5FEB\u65A9\u53EA\u6253\u5730\u9762 \xB7 \u6307\u5411\u4FA7\u540E\u65B9\u6309"+a+"\u8D77\u8DF3"}:h>ze(s,"slash").range+1?{text:i?"\u53F3\u952E\u70B9\u5730\u9760\u8FD1 \xB7 \u51C6\u661F\u653E\u5728\u60F3\u843D\u811A\u7684\u7A7A\u5730":a==="K"?"WASD \u516B\u5411\u9760\u8FD1 \xB7 \u65B9\u5411\u952E\u63A7\u5236\u671D\u5411":"\u63A8\u52A8\u6447\u6746\u9760\u8FD1\uFF0C\u70B9\u5730\u9009\u62E9\u843D\u70B9"}:h>ze(s,"fire").reach?s.cd.slash?{text:"\u5411\u4FA7\u9762\u9760\u8FD1 \xB7 \u4FDD\u6301\u5728\u6A2A\u626B\u5916\u6CBF"}:{key:"slash",text:a==="K"?"\u9762\u5411\u5251\u58EB \xB7 \u6309\u4F4F\u65B9\u5411\u6309 K \u8FDC\u8DF3\uFF0C\u505C\u6B65\u6309 K \u8FD1\u8DF3":"\u7784\u51C6\u5BF9\u624B\u811A\u8FB9 \xB7 "+a+"\u8DF3\u5288\uFF0C\u843D\u5730\u518D\u8FFD\u51FB"}:s.cd.fire?{text:"\u62C9\u5F00\u5230\u6A2A\u626B\u5916\u6CBF \xB7 \u4FDD\u7559\u95EA\u73B0\u8EB2\u7A81\u523A"}:Dn(s,e,ze(s,"fire"),r)?h>ze(r,"fire").reach?{key:"fire",text:"\u73B0\u5728\u4F60\u591F\u5F97\u5230\u4ED6 \xB7 \u6309"+o+"\u6A2A\u626B\u540E\u9000\u5F00"}:{key:"fire",text:"\u8D34\u8EAB\u5BB9\u6613\u5403\u5FEB\u65A9 \xB7 "+o+"\u6A2A\u626B\u540E\u62C9\u5F00"}:{key:"fire",text:"\u6A2A\u626B\u6CA1\u5BF9\u51C6 \xB7 \u8BA9\u6247\u9762\u76D6\u4F4F\u5251\u58EB"}}function x0(n){let e=n.events.find(s=>s.type==="hit"&&s.seat===1&&s.target===0&&s.amount);if(!e)return null;let t=ze(n.actors[1]),i={riposte:"\u666E\u653B\u88AB\u67B6\u53CD\u3002\u770B\u89C1\u62A4\u5708\u5148\u505C\u624B\uFF0C\u6216\u6539\u7528\u5730\u9762\u6280\u3002",line:t?.shove?"\u76FE\u51B2\u547D\u4E2D\u3002\u5411\u4FA7\u9762\u95EA\uFF0C\u522B\u80CC\u9760\u5899\u3002":"\u7A81\u523A\u547D\u4E2D\u3002\u5411\u4FA7\u9762\u8D70\u51FA\u76F4\u7EBF\uFF0C\u817E\u7A7A\u4E5F\u4F1A\u88AB\u523A\u4E2D\u3002",bolt:"\u98DE\u5F39\u547D\u4E2D\u3002\u79BB\u5F00\u5C04\u7EBF\u6216\u7ED5\u5230\u63A9\u4F53\u540E\u3002",circle:"\u65A5\u73AF\u547D\u4E2D\u3002\u5148\u9A97\u51FA\u65A5\u73AF\u518D\u8DF3\u8FDB\u8FD1\u8EAB\u8303\u56F4\u3002",jump:"\u843D\u5730\u9707\u6CE2\u547D\u4E2D\u3002\u63D0\u524D\u79BB\u5F00\u843D\u70B9\u5708\u3002",target:"\u843D\u661F\u547D\u4E2D\u3002\u51FA\u5708\u3001\u95EA\u73B0\u6216\u5728\u5224\u5B9A\u65F6\u817E\u7A7A\u3002",arc:t?.ground?"\u88C2\u5730\u547D\u4E2D\u3002\u5730\u9762\u6280\u4E0D\u80FD\u67B6\u53CD\uFF0C\u4FA7\u79FB\u79BB\u5F00\u6247\u9762\u3002":t?.back?"\u80CC\u523A\u547D\u4E2D\u3002\u7559\u5FC3\u7A7F\u5F71\u7684\u843D\u70B9\uFF0C\u56DE\u8EAB\u9632\u5B88\u3002":"\u8FD1\u6218\u547D\u4E2D\u3002\u9000\u5230\u6247\u9762\u5916\uFF0C\u8D81\u5BF9\u65B9\u6536\u62DB\u53CD\u6253\u3002"}[e.source]??"\u63D0\u524D\u89C2\u5BDF\u51FA\u624B\u65B9\u5411\uFF0C\u907F\u5F00\u653B\u51FB\u8303\u56F4\u3002";return{tick:n.tick,damage:e.amount,tip:i}}function _0(n,e,t){let i=Math.max(0,t.tick-125),s=structuredClone(n);for(let r=0;r<i;r++)ma(s,e[r]);return{state:s,bot:i?structuredClone(e[i-1][1]):null,start:i,until:Math.min(e.length,t.tick+25)}}function p1({kinds:n,variant:e,mode:t,seed:i,level:s,levels:r}){let o=t==="watch";return{mode:t,level:s,...r?{levels:r}:{},controllers:[o?"rule":"human",t==="local"?"human":"rule"],state:{...d0(n,e),seed:i??crypto.getRandomValues(new Uint32Array(1))[0],seat:o?null:0}}}async function y0(n){return p1(n)}var gr=.48,Vl=.015,Su=16,m1=.045,mr=Object.freeze({x:0,z:0});function v0(n){let e=n.height?0:xu(n,1);return(yt[n.kind]?.speed??6.55)*Mt*e}function Qr(n){let e={x:n.x,z:n.z};return Pn(e,gr),e}function wu(n,e,t){let i=e.x-n.x,s=e.z-n.z,r=i*i+s*s;if(!r)return!1;let o=Math.min(1,Math.max(0,((t.x-n.x)*i+(t.z-n.z)*s)/r)),a=n.x+o*i-t.x,l=n.z+o*s-t.z;return a*a+l*l<(t.r+gr-1e-7)**2}function eo(n,e,t){return!t.some(i=>wu(n,e,i))}function g1(n,e,t){let i=Qr(e),s=t.find(a=>We(a,i)<a.r+gr+Vl);if(!s)return i;let r=lt(n,i),o=cr(n,r,s,s.r+gr+Vl);return Number.isFinite(o)?Qr(nn(n,r,o)):Qr(nn(s,lt(s,n),s.r+gr+Vl))}function x1(n){let e=n.flatMap(i=>{let s=(i.r+gr+Vl)/Math.cos(Math.PI/Su);return Array.from({length:Su},(r,o)=>Qr(nn(i,o*2*Math.PI/Su,s)))}).filter(i=>n.every(s=>We(i,s)>=s.r+gr)),t=e.map(()=>[]);for(let i=0;i<e.length;i++)for(let s=i+1;s<e.length;s++){if(!eo(e[i],e[s],n))continue;let r=We(e[i],e[s]);t[i].push([s,r]),t[s].push([i,r])}return{nodes:e,edges:t}}function _1(n,e,t,i){let{nodes:s,edges:r}=i,o=s.map(()=>!1),a=s.map(f=>eo(f,e,t)),l=s.map(f=>We(f,e)),c=s.map(f=>eo(n,f,t)?We(n,f):1/0),h=s.map(()=>-1),d=-1;for(let f=0;f<s.length;f++){let g=-1,x=1/0;for(let p=0;p<s.length;p++)o[p]||c[p]+l[p]>=x||(g=p,x=c[p]+l[p]);if(g<0)break;if(a[g]){d=g;break}o[g]=!0;for(let[p,m]of r[g]){let v=c[g]+m;v>=c[p]||(c[p]=v,h[p]=g)}}if(d<0)return[];let u=[e];for(let f=d;f!==-1;f=h[f])u.push(s[f]);return u.reverse()}function Gl(){let n=null,e=null,t=null,i=0,s=[],r=null;function o(){n=e=t=null,i=0}function a(c){!Number.isFinite(c?.x)||!Number.isFinite(c?.z)||n&&We(n,c)<.025||(n={x:c.x,z:c.z},e=null,i=0)}function l(c,h){if(!n)return mr;let d=c.obstacles.filter(y=>y.hp>0);(d.length!==s.length||d.some((y,S)=>y.x!==s[S].x||y.z!==s[S].z||y.r!==s[S].r))&&(s=d.map(({x:y,z:S,r:M})=>({x:y,z:S,r:M})),r=null,e=null);let f=t&&We(t.position,h)>.28,g=v0(h);if(!g)return mr;if(t&&(i=(h.x-t.position.x)*t.axes.x+(h.z-t.position.z)*t.axes.z>=.003||f?0:i+1,i>=36))return o(),mr;if(!e||f||!eo(h,e.path[0],s)){let y=g1(h,n,s);eo(h,y,s)?e={goal:y,path:[y]}:(r??=x1(s),e={goal:y,path:_1(h,y,s,r)})}let{goal:x,path:p}=e;if(!p.length||We(h,x)<=m1)return o(),mr;for(;p.length>1&&eo(h,p[1],s);)p.shift();let m=p[0],v=Math.max(We(h,m),g),T={x:(m.x-h.x)/v,z:(m.z-h.z)/v};return t={position:{x:h.x,z:h.z},axes:T},T}return{set:a,clear:o,step:l,destination:()=>e?{...e.goal}:null,route:()=>e?.path.map(c=>({...c}))??[]}}function M0(n,e,t){let i=Math.hypot(t.x,t.z),s=v0(e);if(!i||!s)return t;let r=s/Math.max(1,i),o={x:e.x+t.x*r,z:e.z+t.z*r},a=Qr(o);for(let d of n.obstacles){if(d.hp<=0||!wu(e,a,d))continue;let u=e.x-d.x,f=e.z-d.z,g=u*u+f*f;if(!g)return mr;let x=a.x-e.x,p=a.z-e.z,m=Math.min(0,(x*u+p*f)/g);a=Qr({x:a.x-m*u,z:a.z-m*f})}if(a.x===o.x&&a.z===o.z)return t;if(n.obstacles.some(d=>d.hp>0&&wu(e,a,d)))return mr;let l={x:(a.x-e.x)/r,z:(a.z-e.z)/r},c=Math.sin(e.angle),h=Math.cos(e.angle);return t.x*c+t.z*h<-1e-7&&l.x*c+l.z*h>1e-7?mr:l}var Tu=[{name:"Level 4",period:16,directions:4,samples:1,lead:0,error:.26,read:.32},{name:"Level 5",period:10,directions:8,samples:2,lead:.45,error:.12,read:.7},{name:"Level 6",period:6,directions:12,samples:3,lead:.76,error:.045,read:.95}],xa=Tu.length,ii=[...Tu,{name:"Level 1",warning:30,pause:50,stride:16,pace:.72,cadence:3},{name:"Level 2",warning:16,pause:16,powerDelay:4,flank:.48,stride:14,pace:.84,cadence:3},{name:"Level 3",warning:7,pause:6,powerDelay:2,stride:12,pace:.94,cadence:2,flank:.95,technique:!0}],xr=[3,4,5,0,1,2],b0={balanced:[1,.32,1],rush:[.76,.08,.8],kite:[1.23,.67,1],counter:[1.04,.38,1.22]},to=(n,e,t)=>{let i=Math.imul(n^Math.imul(e+1,2654435761)^Math.imul(t+1,2246822519),2146121005);return i=Math.imul(i^i>>>16,2221713035),((i^i>>>16)>>>0)/4294967296},ga=n=>n.shape==="guard"||n.shape==="shield";function S0(n,e,t){let i=ze(t),s=t.action,r=null;i&&s.age<i.wind&&!ga(i)&&!["cross","bolt"].includes(i.shape)&&Dn(t,s,i,e,.12)&&(s.target||!$t(n,t,e))&&(r={left:i.wind-s.age,area:i.ground||i.shape==="circle",low:!i.air,from:s.target??t});for(let o of n.shots){if(o.seat===e.seat)continue;let a=Math.atan2(o.vx,o.vz),l=hr(n,o,a,o.remaining,o.r,o.pierce,o.passed,e);if(l.end?.actor==null)continue;let c=l.length/(Math.hypot(o.vx,o.vz)*Mt);(!r||c<r.left)&&(r={left:c,area:!1,low:!1,from:o})}return r}function y1(n,e,t){let i=Math.min(.66,e*Mt)*t,s={x:n.x+n.vx*i,z:n.z+n.vz*i};return Pn(s,.48),s}function v1(n,e,t,i,s,r,o){let a=ze(e,"fire"),c=(a.shape==="bolt"?8.2:a.reach*.72)*s[0],h=lt(e,t),d=yt[e.kind].speed*i.period*Mt,u=-1/0,f;for(let g=0;g<i.directions;g++){let x=h+2*Math.PI*g/i.directions,p=fn(n,e,x,d),m=We(p,t),v=-Math.abs(m-c)+s[1]*Math.sin(x-h)*r*d;v-=2.5*(d-We(p,e)),n.pickup&&e.hp<e.maxHp-9&&We(n.pickup,e)<4&&(v-=.82*We(p,n.pickup)),o&&o.area&&(v+=1.9*We(p,o.from)),ei(t,lt(t,e))&&(v-=ei(t,lt(t,p))?.62:0),v>u&&(f={x:Math.sin(x),z:Math.cos(x)},u=v)}return f}function M1(n,e,t,i,s,r,o,a,l,c){let h=a&&a.left<=i.wind+2,d=i.retreat||i.shape==="jump",u=h&&a.low&&d&&a.left>Ln&&a.left<=i.wind;if(ga(i))return a&&!a.area&&a.left<=i.wind?76:-1;if(i.shape==="cross"){let S=We(s.landing,t);return $t(n,e,t)||S>3.1||c<1.5||!h&&c<=3.1&&(!t.action||e.cd.spell>.36)?-1:(e.cd.spell?10:26)+(t.action?13:0)+(h?12:0)}if(i.back&&Bi(t,e)&&c<i.reach)return 58;if(i.shape==="circle"&&t.height&&t.action.wind-t.action.age>i.wind&&c<i.reach+1)return 70;if(i.shove&&ze(t)?.ground&&t.action.wind-t.action.age>i.wind&&c<i.reach)return 55;let f=i.shape==="bolt",g=i.retreat?s.landing:e,x=f?oa(n,g,r,i):null,p=!f&&!s.target&&$t(n,e,t),m=!i.ground&&i.shape!=="circle";if(l&&m&&(t.guard>i.wind*Mt||ei(t,lt(t,e))&&t.action.wind-t.action.age>i.wind))return-2;let v=t.height&&t.action.wind-t.action.age>i.wind&&!i.air,T=0;for(let S of o)if(f){let M=S.x-g.x,w=S.z-g.z,_=M*Math.sin(r)+w*Math.cos(r);_>=0&&_<x.length+.74&&Math.abs(M*Math.cos(r)-w*Math.sin(r))<1.15&&T++}else!p&&!v&&Dn(e,s,i,S,.09)&&T++;let y=T/o.length;return u?83:i.retreat&&c<4.3&&We(g,e)>1.4?32:y?i.damage*(.48+.52*y)+(i.shove&&We(t,fn(n,t,lt(e,t),i.shove))<i.shove-.03?10:0)-(i.retreat&&c>4.3?9:0):i.travel&&c>i.reach&&c<i.reach+2.7&&!p?5:f&&x.wall&&c<=i.reach?4:p&&c<=i.reach?3:-1}function b1(n,e,t,i="balanced",s){let r=n.actors[e],o=n.actors[1-e],a=Tu[t],l=b0[i];if(!a||!l||!yt[r.kind])throw Error("\u65E0\u6548\u7684\u804C\u4E1A\u3001\u6253\u6CD5\u6216\u6863\u4F4D");let c=Math.floor(n.tick/a.period),h=n.seed??0,d=We(r,o),u=lt(r,o),f=to(h,c,e),g=(to(h^8713,c,e)*2-1)*a.error,x=to(h,Math.floor(n.tick/49),e)<.5?-1:1,p=S0(n,r,o),m=f<Math.min(1,a.read*l[2])?p:null,v=v1(n,r,o,a,l,x,m),T=0,y=null,S=ti(r),M=Math.min(a.period,9),w=r.action?r.action.wind+r.action.recovery-r.action.age:0,_=ze(r,"fire");for(let A of Qn){let R=ze(r,A),L=R.wind+(R.shape==="bolt"?d/((R.speed??15)*Mt):0),k=[];for(let Q=0;Q<a.samples;Q++)k.push(y1(o,L,a.lead*(Q+1)/a.samples));let X=k.at(-1),U=(ga(R)&&m?lt(r,m.from):R.shape==="cross"?u:lt(r,X))+g,H=We(r,X),Z=ss(n,r,R,A,U,H),z;if(A==="dash"?z=m&&m.left<=a.period+3?62:d>5.3&&d<4.4+_.reach&&_.shape!=="bolt"&&(ze(o,"fire").shape==="bolt"||i==="rush")?6:-1:z=M1(n,r,o,R,Z,U,k,m,t,d),s&&s.options++,!(r.stun>M*Mt||r.dash>M*Mt||r.cd[A]>M*Mt)&&!(r.action&&w>M&&(A==="dash"?!Rs(r):A!==S))&&!(S==="slash"&&!m&&d>4.3)&&z>T&&(T=z,y={...v,angle:U,distance:H,[A]:!0},A==="dash"&&!m&&(y.x=Math.sin(u),y.z=Math.cos(u)),A==="dash"&&m)){let Q=lt(m.from,r)+x*.78;y.x=Math.sin(Q),y.z=Math.cos(Q)}}return s&&(s.decisions++,s.options++,s.projections+=a.samples*4,s.headings+=a.directions),y??{...v,angle:u+g,distance:d}}function S1(n,e,t,i,s){let r=n.actors[e],o=n.actors[1-e],{warning:a,pause:l,stride:c}=s,h=i?.count??0,d=ze(r,"fire"),u=ze(r,"slash"),f=Math.max(0,d.damage-13)*(s.powerDelay??0),g=s.technique&&!r.action&&!r.stun&&!r.cd.slash;if(i?.prepare){if(n.tick<i.strikeTick)return i;let{angle:M,distance:w,prepare:_}=i,A=ze(r,_);return{angle:M,distance:w,[_]:!0,count:h+1,restUntil:n.tick+A.wind+A.recovery+l+f+Math.floor(12*to(n.seed??0,h,e))}}if(g&&ga(u)&&n.tick%16===0){let M=S0(n,r,o);if(M&&!M.area&&M.left<=u.wind&&to(n.seed??0,n.tick,e)<.62)return{angle:lt(r,M.from),slash:!0,count:h,restUntil:n.tick+u.wind+u.recovery+l}}if(n.tick<i?.restUntil){let M={count:h,angle:i.angle,restUntil:i.restUntil};if(s.flank&&!r.action&&!r.stun&&(s.technique||h%2===0)){let w=to(n.seed??0,h,e)<.5?1:-1;M.x=Math.cos(M.angle)*w*s.flank,M.z=-Math.sin(M.angle)*w*s.flank}return M}if(n.tick<i?.walkUntil)return i;let x=We(r,o),p=lt(r,o),v=(d.shape==="bolt"?6:Math.min(2.2,d.reach*.88))*Math.min(1.1,b0[t][0]);if(g&&h>=1&&x<5&&!ga(u))return{angle:p,distance:x,slash:!0,count:h,restUntil:n.tick+u.wind+u.recovery+l};let T=ze(r,"spell"),y=s.technique&&!h&&x<=Math.min(8,T.range??T.reach)&&!$t(n,r,o);if(x>v&&!y){let M=p;if(is(n,r,p,x,.48)<x-.001){let _=Gl();_.set(o);let A=_.step(n,r);(A.x||A.z)&&(M=Math.atan2(A.x,A.z))}let w=Math.min(s.pace,(x-v+.2)/(yt[r.kind].speed*c*Mt));return{count:h,angle:M,x:w*Math.sin(M),z:w*Math.cos(M),walkUntil:n.tick+c}}if(n.tick<50||r.stun||r.action)return{count:h,angle:p};let S=(y||(h+1)%s.cadence===0)&&!r.cd.spell?"spell":"fire";return{count:h,angle:p,distance:x,prepare:S,strikeTick:n.tick+a}}function w0(n,e,t,i="balanced",s,r){if(ii[t]?.warning)return S1(n,e,i,s,ii[t]);let o=n.actors[e],a=n.actors[1-e];if(!s||n.tick%ii[t].period===0){let f=b1(n,e,t,i,r);return{...f,bearingOffset:f.angle-lt(o,a),rangeOffset:f.distance-We(o,a)}}let{x:l,z:c,bearingOffset:h,rangeOffset:d}=s,u={x:l,z:c,bearingOffset:h,rangeOffset:d,angle:lt(o,a)+h,distance:Math.max(0,We(o,a)+d)};return n.tick%ii[t].period<9?{...s,...u}:u}function T0(n,e,t=!1,i=["J","K","L","\u7A7A\u683C"]){let[s,r]=n.actors,o=ze(r),a=r.action,l=a?a.wind-a.age:0,c=ze(s,"slash"),h=ze(s,"spell"),d=t?c.name:i[1],u=t?h.name:i[2];if(s.stun)return"";if(e==="block"&&ti(s)==="spell")return"\u5DF2\u683C\u6321 \xB7 \u73B0\u5728\u6309 "+u+" \u53CD\u51B2";if(e==="flank"&&a&&o.shape==="shield"&&l>0){if(s.action?.key==="spell")return"";if(s.action?.key==="slash"&&s.action.age<s.action.wind)return!t&&d==="K"?"\u7A7F\u5F71\u4E2D \xB7 \u53CD\u65B9\u5411 + L \u80CC\u523A":"\u7A7F\u5F71\u4E2D \xB7 \u91CD\u65B0\u6307\u5411\u5BF9\u624B";if(Bi(r,s)&&We(r,s)<=h.reach&&!s.cd.spell)return"\u5DF2\u7ECF\u7ED5\u80CC \xB7 \u63A5 "+u;if(!s.cd.slash&&!$t(n,s,r))return!t&&d==="K"?"\u9762\u5411\u5BF9\u624B \xB7 \u505C\u6B65\u6309 K \u7A7F\u5230\u80CC\u540E":"\u6307\u5411\u5BF9\u624B\u80CC\u540E \xB7 \u6309 "+d+" \u7A7F\u5230\u80CC\u540E"}if(!a||l<=0)return"";if(e==="block"&&o.pierce&&!s.cd.slash)return"\u6B63\u9762\u8FCE\u7BAD \xB7 \u6309 "+d+" \u4E3E\u76FE";if(!Dn(r,a,o,s))return"";if(e==="jump"){if(s.action?.key==="slash")return s.action.wind-s.action.age<=l?"\u8FD9\u6B21\u8DF3\u65E9\u4E86 \xB7 \u4F1A\u5148\u843D\u5730":s.action.age+l<Ln?"\u8D77\u8DF3\u665A\u4E86 \xB7 \u8FD8\u6CA1\u79BB\u5730":"\u4FDD\u6301\u817E\u7A7A \xB7 \u7B49\u843D\u661F\u843D\u4E0B";if(s.cd.slash||s.action)return"";if(l>c.wind)return"\u5148\u7B49\u4E00\u7B49 \xB7 \u843D\u661F\u8FD8\u5728\u84C4\u529B";if(l>Ln)return"\u73B0\u5728\u6309 "+d+" \xB7 \u8DF3\u8FC7\u843D\u661F"}return e==="flash"&&!s.cd.dash&&!s.action?"\u6307\u5411\u5708\u5916\u7A7A\u5730 \xB7 \u6309"+(t?"\u95EA\u73B0":"\u7A7A\u683C")+"\u51FA\u5708":e==="parry"&&!s.cd.slash&&!s.action&&l<=c.wind?"\u73B0\u5728\u6309 "+d+" \xB7 \u67B6\u53CD\u7A81\u523A":""}function A0(n,e,t){let[i]=n.actors;if(!e.find(a=>a.type==="hit"&&a.target===0&&a.amount))return"";let r=ze(i,"slash"),o=i.cd.slash?r.cooldown-Math.round(i.cd.slash/Mt):null;return t==="jump"?o!==null&&o<Ln?"\u8D77\u8DF3\u665A\u4E86 \xB7 \u79BB\u5730\u9700\u8981 "+(Ln*Mt).toFixed(2)+" \u79D2":o!==null&&o>=r.wind?"\u8DF3\u65E9\u4E86 \xB7 \u843D\u661F\u524D\u5DF2\u7740\u5730":"\u843D\u661F\u547D\u4E2D \xB7 \u91D1\u5708\u5C55\u5F00\u4E00\u534A\u65F6\u6309\u8DF3\u5288":t==="parry"?o!==null&&o>=r.wind?"\u67B6\u53CD\u592A\u65E9 \xB7 \u9632\u5FA1\u5DF2\u7ED3\u675F":"\u7A81\u523A\u547D\u4E2D \xB7 \u770B\u5230\u76F4\u7EBF\u518D\u67B6\u53CD":t==="flash"?i.cd.dash?"\u95EA\u73B0\u540E\u4ECD\u5728\u5708\u5185 \xB7 \u6362\u4E2A\u65B9\u5411\u907F\u5F00\u63A9\u4F53":"\u843D\u661F\u547D\u4E2D \xB7 \u8BD5\u7740\u5411\u5708\u5916\u95EA\u73B0":t==="block"?o!==null&&o>=r.wind?"\u4E3E\u76FE\u8FC7\u65E9 \xB7 \u7BAD\u5230\u65F6\u5DF2\u6536\u76FE":i.action?.key==="slash"?"\u7BAD\u4ECE\u4FA7\u540E\u65B9\u6253\u5165 \xB7 \u9762\u5411\u5C04\u624B\u4E3E\u76FE":"\u6CA1\u63A5\u4F4F\u7BAD \xB7 \u7B49\u7EFF\u7EBF\u51FA\u73B0\u518D\u4E3E\u76FE":""}var Au={duelist:["#81e9d3","M4 20 19 5m-3 0h3v3M6 13l5 5m-6-2-2 2 3 3 2-2"],breaker:["#ffab7f","m4 20 7-7m-4 0 4 4m-1-5L17 4l3 3-7 8z"],arcanist:["#dec0ff","M12 3l2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3z"],ranger:["#c9e787","M5 4c10 1 14 5 15 15M5 4l15 15m-15 1L18 7m-5 0h5v5"],shade:["#ff9db6","M4 7c5-3 11-3 16 0-1 7-4 11-8 13-4-2-7-6-8-13zm3 4 3 1m7-1-3 1"],warden:["#a4cbff","M12 3 20 6v6c0 4-3 7-8 9-5-2-8-5-8-9V6zm0 5v8m-4-4h8"]},E0={duelist:{fire:["\u8D34\u8EAB\u671D\u524D\u5FEB\u65A9\u3002","\u8EAB\u524D\u7684\u77ED\u6247\u9762\u5F88\u5FEB\u4EAE\u8D77\u3002","\u9000\u5230\u6247\u9762\u5916\uFF0C\u6216\u5728\u8FD1\u8EAB\u65F6\u7528\u67B6\u53CD\u3002"],slash:["\u6309\u4E0B\u9A6C\u4E0A\u67B6\u4F4F\u5200\u5251\u548C\u98DE\u5F39\u3002","\u5251\u58EB\u5468\u8EAB\u4EAE\u8D77\u67B6\u53CD\u7279\u6548\u3002","\u7B49\u67B6\u53CD\u7ED3\u675F\uFF0C\u6216\u7528\u91D1\u8272\u7EB9\u8DEF\u7684\u5730\u9762\u6280\u548C\u65A5\u73AF\u3002"],spell:["\u5148\u5224\u5B9A\u524D\u65B9\u76F4\u7EBF\uFF0C\u518D\u5411\u524D\u51B2\u3002\u4E5F\u80FD\u51FB\u4E2D\u7A7A\u4E2D\u7684\u5BF9\u624B\u3002","\u76F4\u7EBF\u7A84\u9053\u4EAE\u8D77\uFF0C\u5251\u58EB\u9501\u5B9A\u65B9\u5411\u3002","\u6A2A\u79FB\u79BB\u5F00\u7A84\u9053\u3002\u6B63\u9762\u5E94\u5BF9\u53EF\u4E3E\u76FE\u6216\u67B6\u53CD\u3002"]},breaker:{fire:["\u6A2A\u5411\u6325\u5251\uFF0C\u626B\u8FC7\u9762\u524D\u7684\u4E00\u5927\u7247\u3002","\u524D\u65B9\u5F20\u5F00\u5BBD\u6247\u9762\u3002","\u5F80\u540E\u9000\uFF0C\u8D34\u8EAB\u65F6\u53EF\u4EE5\u7ED5\u80CC\u3002\u8D77\u8DF3\u6216\u67B6\u53CD\u4E5F\u80FD\u907F\u5F00\u3002"],slash:["\u9501\u5B9A\u843D\u70B9\uFF0C\u8DF3\u8FC7\u53BB\u7838\u4E2D\u5708\u5185\u4ECD\u5728\u5730\u4E0A\u7684\u5BF9\u624B\u3002","\u5730\u4E0A\u4EAE\u8D77\u91D1\u5708\uFF0C\u5927\u5251\u58EB\u968F\u540E\u817E\u7A7A\u3002","\u5148\u79BB\u5F00\u91D1\u5708\u3002\u5BF9\u624B\u817E\u7A7A\u540E\uFF0C\u53EF\u7528\u65A5\u73AF\u51FB\u843D\u3002"],spell:["\u84C4\u529B\u540E\u6253\u51FA\u91D1\u8272\u6247\u9762\u3002\u53EA\u6253\u5730\u9762\uFF0C\u53EF\u7A7F\u8FC7\u683C\u6321\u3002","\u91D1\u8272\u6247\u9762\u7684\u4EAE\u8FB9\u5411\u5916\u5C55\u5F00\u3002","\u79BB\u5F00\u6247\u9762\u6216\u5728\u5224\u5B9A\u65F6\u817E\u7A7A\u3002\u8D34\u8EAB\u53EF\u7ED5\u5230\u80CC\u540E\u3002"]},arcanist:{fire:["\u6CBF\u7784\u51C6\u65B9\u5411\u53D1\u5C04\u661F\u5F39\uFF0C\u80FD\u6253\u5230\u7A7A\u4E2D\u3002","\u5148\u51FA\u73B0\u7EC6\u957F\u9884\u8B66\u7EBF\uFF0C\u518D\u98DE\u51FA\u4E00\u9897\u661F\u5F39\u3002","\u6A2A\u79FB\u6216\u501F\u63A9\u4F53\u62E6\u4F4F\u661F\u5F39\uFF0C\u67B6\u53CD\u53EF\u628A\u5B83\u5F39\u56DE\u3002"],slash:["\u4EE5\u81EA\u5DF1\u4E3A\u4E2D\u5FC3\u8FF8\u53D1\u5706\u73AF\uFF0C\u63A8\u5F00\u5730\u9762\u654C\u4EBA\u5E76\u51FB\u843D\u7A7A\u4E2D\u654C\u4EBA\u3002","\u6CD5\u5E08\u811A\u8FB9\u4EAE\u8D77\u4E00\u5708\u5149\u3002","\u62C9\u5F00\u8DDD\u79BB\uFF0C\u6216\u5728\u5706\u73AF\u6269\u5F00\u65F6\u95EA\u73B0\u3002\u4E3E\u76FE\u548C\u67B6\u53CD\u90FD\u6321\u4E0D\u4F4F\u3002"],spell:["\u8D77\u624B\u9501\u5B9A\u5730\u9762\uFF0C\u843D\u661F\u8D8A\u8FC7\u63A9\u4F53\u7838\u4E2D\u5708\u5185\u3002","\u91D1\u5708\u51FA\u73B0\u5728\u5730\u4E0A\uFF0C\u76EF\u4F4F\u843D\u70B9\u3002","\u8D76\u5728\u843D\u661F\u524D\u51FA\u5708\u3002\u6765\u4E0D\u53CA\u8D70\u65F6\u7528\u95EA\u73B0\uFF0C\u4E5F\u53EF\u8DF3\u8D77\u6765\u907F\u5F00\u5224\u5B9A\u3002"]},ranger:{fire:["\u5FEB\u901F\u53D1\u5C04\u76F4\u7EBF\u8F7B\u7BAD\uFF0C\u80FD\u6253\u7A7A\u4E2D\u3002","\u6709\u77ED\u6682\u76F4\u7EBF\u9884\u8B66\uFF0C\u968F\u540E\u51FA\u7BAD\u3002","\u6A2A\u79FB\uFF0C\u6216\u8BA9\u63A9\u4F53\u6321\u5728\u4F60\u548C\u5F13\u7BAD\u624B\u4E4B\u95F4\u3002"],slash:["\u5411\u540E\u8DF3\uFF0C\u843D\u5730\u65F6\u671D\u539F\u7784\u51C6\u65B9\u5411\u5C04\u7BAD\u3002","\u540E\u65B9\u51FA\u73B0\u865A\u7EBF\u548C\u843D\u70B9\u5708\u3002","\u79BB\u5F00\u539F\u5148\u7684\u5C04\u7EBF\u3002\u53EF\u4EE5\u7528\u65A5\u73AF\u51FB\u843D\u6B63\u5728\u540E\u8DC3\u7684\u5F13\u7BAD\u624B\u3002"],spell:["\u957F\u8DDD\u79BB\u5C04\u51FB\uFF0C\u7BAD\u53EF\u7A7F\u8FC7\u4E00\u5C42\u63A9\u4F53\u3002","\u51FA\u73B0\u8F83\u957F\u7684\u7EFF\u8272\u76F4\u7EBF\u9884\u8B66\u3002","\u6A2A\u79FB\u79BB\u7EBF\u3002\u53EA\u6709\u4E00\u5C42\u63A9\u4F53\u65F6\uFF0C\u4ECD\u9700\u8981\u8EB2\u7BAD\u6216\u7528\u6B63\u9762\u4E3E\u76FE\u3001\u67B6\u53CD\u3002"]},shade:{fire:["\u8FC5\u901F\u524A\u8FC7\u8EAB\u524D\u4E00\u5C0F\u7247\u6247\u9762\u3002","\u8D34\u8EAB\u65F6\u7559\u5FC3\u523A\u5BA2\u9762\u524D\u7684\u77ED\u6247\u9762\u3002","\u7528\u8EAB\u4F4D\u4FDD\u6301\u8DDD\u79BB\u3002\u8FD1\u8EAB\u4E5F\u53EF\u4EE5\u67B6\u53CD\u3002"],slash:["\u7A7F\u5230\u6307\u5B9A\u7684\u843D\u70B9\uFF0C\u81EA\u5DF1\u7784\u51C6\u4E0B\u4E00\u51FB\u3002","\u7EA2\u8272\u843D\u70B9\u5708\u548C\u865A\u7EBF\u6807\u51FA\u7A7F\u5F71\u53BB\u5411\u3002","\u8C03\u6574\u671D\u5411\uFF0C\u522B\u5728\u843D\u70B9\u9644\u8FD1\u7A7A\u6325\u3002\u7A7F\u5F71\u9014\u4E2D\u4ECD\u53EF\u53D7\u4F24\u3002"],spell:["\u8FD1\u8EAB\u51FA\u624B\u3002\u8D77\u624B\u65F6\u4FBF\u5728\u654C\u4EBA\u80CC\u540E\u4E14\u591F\u8FD1\uFF0C\u6216\u547D\u4E2D\u65F6\u5728\u80CC\u540E\uFF0C\u90FD\u6709\u989D\u5916\u4F24\u5BB3\u3002","\u80CC\u523A\u5DF2\u7ECF\u5BF9\u51C6\u80CC\u8EAB\u65F6\uFF0C\u6247\u9762\u4F1A\u6CDB\u7EA2\u3002","\u9762\u5BF9\u523A\u5BA2\u5E76\u79BB\u5F00\u6247\u9762\uFF0C\u6216\u5728\u547D\u4E2D\u65F6\u67B6\u53CD\u3002"]},warden:{fire:["\u5411\u524D\u6325\u9524\uFF0C\u6253\u4E2D\u6247\u9762\u5185\u7684\u5BF9\u624B\u3002","\u76FE\u536B\u8EAB\u524D\u51FA\u73B0\u6247\u9762\u3002","\u5411\u540E\u9000\u6216\u6A2A\u79FB\u7ED5\u80CC\u3002\u5200\u5251\u548C\u9524\u51FB\u90FD\u53EF\u88AB\u67B6\u53CD\u3002"],slash:["\u6309\u4E0B\u9A6C\u4E0A\u4E3E\u76FE\uFF0C\u62B5\u6321\u6B63\u9762\u5200\u5251\u548C\u98DE\u5F39\u3002","\u6B63\u9762\u4EAE\u8D77\u84DD\u8272\u76FE\u5F27\uFF0C\u6321\u4F4F\u4E4B\u540E\u76FE\u5F27\u53D8\u4EAE\u3002","\u7ED5\u5230\u76FE\u540E\uFF0C\u6216\u7528\u91D1\u8272\u7EB9\u8DEF\u7684\u5730\u9762\u6280\u548C\u65A5\u73AF\u3002"],spell:["\u6CBF\u76F4\u9053\u51B2\u950B\uFF0C\u628A\u547D\u4E2D\u7684\u654C\u4EBA\u5F80\u524D\u63A8\u3002","\u76FE\u536B\u524D\u65B9\u51FA\u73B0\u76F4\u9053\uFF0C\u6B64\u65F6\u76FE\u4E0D\u518D\u683C\u6321\u3002","\u6A2A\u79FB\u51FA\u76F4\u9053\uFF0C\u9009\u79BB\u5899\u8FDC\u7684\u4E00\u4FA7\u3002\u84C4\u529B\u4E2D\u7684\u5730\u9762\u6280\u4F1A\u88AB\u76FE\u51B2\u6253\u65AD\u3002"]},dash:["\u671D\u9009\u5B9A\u65B9\u5411\u95EA\u73B0\u3002\u952E\u76D8\u505C\u6B65\u65F6\u6CBF\u6700\u540E\u671D\u5411\u3002","\u77AC\u79FB\u65F6\u539F\u5730\u7559\u4E0B\u95EA\u73B0\u75D5\u8FF9\u3002","\u7B49\u5BF9\u624B\u73B0\u8EAB\u3001\u95EA\u907F\u7ED3\u675F\u518D\u51FA\u62DB\uFF0C\u6216\u9884\u5224\u5176\u843D\u811A\u70B9\u3002"]},w1=.5,ls=n=>(n*Mt).toFixed(2)+" \u79D2",Vn=n=>Number(n.toFixed(2))+" \u7C73",Cu=n=>Math.round(2*n*180/Math.PI)+"\xB0",R0=(n,e,t)=>Math.max(e,Math.min(t,n)),Eu=["J","K","L","\u7A7A\u683C"];function T1(n){let{shape:e,wind:t,recovery:i}=n,s=e==="shield"||e==="guard",r=e==="flash",o=e==="bolt",a=n.speed||15,l=o?Math.ceil((n.reach-In)/(a*Mt)):0,c=t+i,h=Math.max(c,o?t+l:0);return{defense:s,flash:r,bolt:o,speed:a,flight:l,end:h,lock:c}}function A1(n,e){let[,t,i,s]=e;if(n.near&&t==="K")return"\u505C\u6B65\u6CBF\u671D\u5411\u65BD\u653E "+Vn(n.near)+"\uFF0C\u6309\u4F4F\u65B9\u5411\u65BD\u653E "+Vn(n.range??n.reach)+"\u3002"+(n.shape==="cross"?"\u7A7F\u8FC7\u5BF9\u624B\u540E\u6309\u53CD\u65B9\u5411 + L \u80CC\u523A\u3002":n.shape==="jump"?"\u8D77\u624B 0.10 \u79D2\u540E\u817E\u7A7A\u3002":"\u8D77\u624B\u65F6\u786E\u5B9A\u843D\u70B9\u3002");switch(n.shape){case"guard":return`\u8FD1\u8EAB\u67B6\u53CD\u81EA\u52A8\u56DE\u51FB ${n.damage} \u70B9\u3002\u5F39\u56DE\u98DE\u5F39\u8FFD\u52A0 7 \u70B9\u3002\u67B6\u53CD\u6210\u529F\u53EF\u9A6C\u4E0A\u7528\u4EFB\u610F\u5DF2\u5C31\u7EEA\u7684\u62DB\u5F0F\u3002`;case"shield":return`\u6321\u4F4F\u540E\u53EF\u4EE5\u7528 ${i} \u63A5\u76FE\u51B2\uFF0C\u683C\u6321\u671F\u95F4\u548C\u6536\u62DB\u671F\u95F4\u90FD\u80FD\u63A5\u3002\u76FE\u53EA\u4FDD\u62A4\u6B63\u9762 ${Cu(n.arc)}\u3002`;case"flash":return"\u95EA\u73B0\u671F\u95F4\u514D\u4F24\uFF0C\u5899\u548C\u63A9\u4F53\u4F1A\u622A\u77ED\u4F4D\u79FB\u3002\u51FA\u62DB\u5224\u5B9A\u5B8C\u6210\u540E\uFF0C\u53EF\u7528\u95EA\u73B0\u53D6\u6D88\u5269\u4F59\u6536\u62DB\u3002";case"target":return"\u8D77\u624B 0.18 \u79D2\u540E\u79FB\u52A8\u52A0\u5FEB\uFF0C\u843D\u661F\u4ECD\u4F1A\u6253\u5411\u539F\u5148\u9501\u5B9A\u7684\u843D\u70B9\u3002";case"jump":return`\u8D77\u624B ${ls(Ln)} \u65F6\u817E\u7A7A\uFF0C\u76F4\u5230\u843D\u5730\u3002\u7A7A\u4E2D\u80FD\u8EB2\u8FC7\u5730\u9762\u6280\u548C\u4E00\u822C\u6325\u780D\uFF0C\u4ECD\u53EF\u80FD\u88AB\u98DE\u5F39\u3001\u7A81\u523A\u6216\u65A5\u73AF\u51FB\u4E2D\u3002`;case"circle":return"\u51FB\u843D\u7A7A\u4E2D\u7684\u5BF9\u624B\u65F6\u8FFD\u52A0 8 \u70B9\u4F24\u5BB3\uFF0C\u5E76\u6253\u65AD\u5BF9\u65B9\u5F53\u524D\u62DB\u5F0F\u3002";case"cross":return`\u628A\u5149\u6807\u653E\u5230\u5BF9\u624B\u8EAB\u540E\uFF0C\u7A7F\u8FC7\u53BB\u540E\u91CD\u65B0\u7784\u51C6\uFF0C\u63A5 ${i} \u80CC\u523A\u3002\u5899\u548C\u63A9\u4F53\u4F1A\u6321\u4F4F\u7A7F\u5F71\u3002`;case"bolt":return n.pierce?`\u7A7F\u7B2C\u4E00\u5C42\u63A9\u4F53\u540E\u5C11\u6253 9 \u70B9\uFF0C\u7B2C\u4E8C\u5C42\u4F1A\u62E6\u7BAD\u3002\u524D ${ls(n.wind/2)} \u53EF\u7528 ${t} \u8DC3\u5C04\u64A4\u62DB\uFF0C\u4E24\u62DB\u90FD\u8FDB\u51B7\u5374\u3002`:n.retreat?`\u6700\u591A\u540E\u8DC3 ${Vn(n.retreat)}\u3002\u817E\u7A7A\u53EF\u8D8A\u8FC7\u5730\u9762\u6280\uFF0C\u843D\u5730\u624D\u4F1A\u51FA\u7BAD\u3002`:"\u98DE\u5F39\u53EF\u88AB\u5251\u58EB\u5F39\u56DE\uFF0C\u4E5F\u80FD\u88AB\u76FE\u536B\u6B63\u9762\u6321\u4F4F\u3002";default:return n.back?"\u80CC\u540E\u6307\u76EE\u6807\u671D\u5411\u7684\u53CD\u65B9\u5411\uFF0C\u4E24\u4FA7\u5404 60\xB0\u3002\u6B63\u9762\u547D\u4E2D\u4ECD\u6709\u57FA\u7840\u4F24\u5BB3\u3002":n.shove?`\u6700\u591A\u63A8\u5F00\u654C\u4EBA ${Vn(n.shove)}\u3002\u628A\u654C\u4EBA\u649E\u5230\u5899\u6216\u63A9\u4F53\u65F6\u8FFD\u52A0 ${n.wall} \u70B9\u4F24\u5BB3\u3002`:n.ground?"\u5730\u9762\u6280\u53EF\u8D8A\u8FC7\u76FE\u548C\u67B6\u53CD\uFF0C\u817E\u7A7A\u548C\u95EA\u73B0\u53EF\u907F\u5F00\u3002":`\u6765\u4E0D\u53CA\u8D70\u51FA\u8303\u56F4\u65F6\uFF0C\u53EF\u4EE5\u7528 ${s} \u95EA\u73B0\u3002\u4E5F\u53EF\u4EE5\u63D0\u524D\u62C9\u5F00\u8DDD\u79BB\u3002`}}function E1(n){let{shape:e,reach:t}=n;switch(e){case"guard":return["\u5468\u8EAB\u67B6\u53CD","\u8FD1\u8EAB\u56DE\u51FB "+Vn(t)];case"shield":return["\u6B63\u9762 "+Cu(n.arc)];case"target":case"jump":return["\u843D\u70B9\u6700\u8FDC "+Vn(n.range),"\u5224\u5B9A\u534A\u5F84 "+Vn(t)];case"arc":return["\u5224\u5B9A\u534A\u5F84 "+Vn(t),"\u6247\u9762 "+Cu(n.arc)];case"line":return["\u5224\u5B9A\u957F "+Vn(t),"\u5224\u5B9A\u5BBD "+Vn(2*n.width),"\u4F4D\u79FB\u6700\u591A "+Vn(n.travel)];case"circle":return["\u5224\u5B9A\u534A\u5F84 "+Vn(t)];case"bolt":return["\u5F39\u5FC3\u6700\u8FDC "+Vn(t),"\u5224\u5B9A\u5BBD "+Vn(2*xi),(n.speed||15)+" \u7C73/\u79D2"];default:return["\u4F4D\u79FB\u6700\u591A "+Vn(t)]}}function C1(n){return n.shape==="shield"||n.shape==="cross"||n.shape==="flash"?["\u2014","\u65E0\u76F4\u63A5\u4F24\u5BB3"]:n.shape==="guard"?[n.damage,"\u8FD1\u8EAB\u56DE\u51FB"]:n.wall?[n.damage+" / "+(n.damage+n.wall),"\u547D\u4E2D / \u649E\u5899"]:n.back?[n.damage+" / "+(n.damage+n.back),"\u6B63\u9762 / \u80CC\u540E"]:n.pierce?[n.damage+" / "+(n.damage-9),"\u547D\u4E2D / \u7A7F\u63A9\u4F53"]:n.shape==="circle"?[n.damage+" / "+(n.damage+8),"\u547D\u4E2D / \u51FB\u843D"]:[n.damage,"\u4F24\u5BB3"]}function C0(n,e){let t=n*Math.cos(e),i=n*Math.sin(e);return`M0 0 L${t} ${-i} A${n} ${n} 0 ${e>Math.PI/2?1:0} 1 ${t} ${i} Z`}var no=(n,e,t,i)=>`<circle cx="${n}" cy="${e}" r="${t}" class="${i}" />`,_a=(n,e)=>`<line x1="${n}" x2="${e}" y1="0" y2="0" class="gb-route"/>${no(e,0,.34,"gb-waypoint")}`,R1=()=>'<circle r="7" class="gb-pawn-halo"/><path d="M8 0 -4-5 -2 0 -4 5Z" class="gb-pawn"/>',I1=(n,e,t)=>`<g transform="translate(${n} ${e})"><g class="gb-example ${t?"gb-in":"gb-out"}">
    <circle r="7"/><path d="${t?"m-3 0 2 2 4-4":"m-2.5-2.5 5 5m0-5-5 5"}"/>
  </g></g>`;function P1(n){let{shape:e,reach:t,range:i,arc:s,retreat:r,travel:o,ground:a,pierce:l,width:c}=n,h=0,d=t,u=3.35,f="",g="",x="",p=[];switch(e){case"arc":f=`<path d="${C0(t,s)}" class="gb-area"/>`,u=Math.max(u,t+.65),p=[[t*.62,.42],[t*.5,t*Math.sin(s)+.48]];break;case"line":f=`<rect x="0" y="${-c}" width="${t}" height="${2*c}" class="gb-area"/>`,g=_a(.4,o),p=[[t*.77,c*.38],[t*.77,c+.68]];break;case"bolt":{let m=-(r??0);f=`<rect x="${m+In-xi}" y="${-xi}" width="${t-In+2*xi}"
        height="${2*xi}" rx="${xi}" class="gb-area"/>`,r&&(g=_a(0,m)),l&&(x=no(6,0,1.05,"gb-cover")+'<path d="M5.45 .45l.76-.63m-.24 .63 .66-.89" class="gb-axis"/>'),p=[[m+t*.64,xi*.3],[m+t*.64,1.78]],h=m,d=m+t;break}case"circle":f=no(0,0,t,"gb-area"),h=-t,u=t+1.24,p=[[t*.65,.55],[t*.6,-(t+.15)]];break;case"target":case"jump":f=no(i,0,t,"gb-area"),g=_a(0,i),p=[[i+t*.36,.48],[i+t*.36,t+.57]],d=i+t,u=Math.max(u,t+1.4);break;case"guard":f=no(0,0,t,"gb-area"),h=-t,u=t+1.15,p=[[t*.52,.43],[t+.62,.5]];break;case"shield":{let m=t+.9;f=`<path d="${C0(m,s)}" class="gb-area"/>`,d=m+.9,p=[[m*.73,.1],[-1.4,-1.5]];break}case"cross":g=_a(0,t),x=no(t-n.beyond,0,.42,"gb-dummy");break;case"flash":g=_a(0,t);break}return{start:h,end:d,vertical:u,area:f,movement:g,landmark:x,sample:p,ground:a}}function L1(n,e){let{start:t,end:i,vertical:s,area:r,movement:o,landmark:a,sample:l,ground:c}=P1(n),h=Math.max(1.7,(i-t)*.115),d=Math.min(516/(i-t+h*2),209/(2*s)),u=280-(t+i)*d/2,f=d<22?5:1,g=126;e.innerHTML=`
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
      ${l.map(([x,p],m)=>I1(x,p,m===0)).join("")}
    </g>
    <g class="gb-ruler-labels" aria-hidden="true">
      <path d="M24 230v8m0-4h${d*f}m0-4v8" class="gb-ruler"/>
      <text x="24" y="223" class="gb-distance">${f} \u7C73</text>
      <path d="M472 234h62m-7-4 7 4-7 4" class="gb-ruler"/>
      <text x="472" y="223" class="gb-distance">\u7784\u51C6\u65B9\u5411</text>
    </g>
    <circle cx="${u}" cy="${g}" r="4.5" class="gb-origin"/>
    <g class="gb-caster">${R1()}</g>
    <g class="gb-shot">
      <path d="M-21 0H0" class="gb-trail"/>
      <circle r="4.5"/>
    </g>`;for(let x of e.querySelectorAll(".gb-example"))x.setAttribute("transform",`scale(${1/d})`);return{scale:d,shift:u,origin:g,zone:e.querySelector(".gb-area-group"),caster:e.querySelector(".gb-caster"),shot:e.querySelector(".gb-shot")}}function D1(n,e,t){let{shape:i,wind:s,reach:r,range:o,travel:a,retreat:l,recovery:c}=n,{defense:h,flash:d,bolt:u,flight:f,speed:g,lock:x}=e,p=(i==="jump"||l)&&t>=Ln&&t<s,m=R0((t-Ln+1)/Math.max(1,s-Ln+1),0,1),v=u&&t>=s&&t<s+f,T=0;d&&(T=r),l&&(T=-l*m),i==="jump"&&(T=o*m),i==="cross"&&t>=s&&(T=r),a&&t>=s&&(T=a);let y=t>=x?"\u52A8\u4F5C\u7ED3\u675F":"\u6536\u62DB",S=y;return h?S=t<s?i==="shield"?"\u4E3E\u76FE\u751F\u6548":"\u67B6\u53CD\u751F\u6548":y:d?S=t<c?"\u95EA\u73B0\u514D\u4F24":"\u95EA\u73B0\u7ED3\u675F":p?S="\u817E\u7A7A":t<s?S="\u8D77\u624B":v?S=t===s?"\u53D1\u5C04":"\u98DE\u5F39\u5728\u9014":t===s&&(S=i==="cross"?"\u7A7F\u5F71\u5230\u8FBE":"\u653B\u51FB\u5224\u5B9A"),{x:T,airborne:p,turn:!1,projectile:v,shot:T+Math.min(r,In+(1+t-s)*g*Mt),active:h?t<s:d?t<c:u?v:t===s,after:h?t>=s:t>s&&!v,label:S}}function U1(n){return n.shape==="guard"?"\u5708\u5185\u67B6\u53CD\u53EF\u56DE\u51FB \xB7 \u5708\u5916\u4ECD\u53EF\u6321\u62DB":n.shape==="shield"?"\u793A\u610F\u6B63\u9762\u683C\u6321\u89D2\u5EA6 \xB7 \u4FA7\u540E\u65B9\u9732\u7A7A":n.shape==="cross"?"\u865A\u7EBF\u4E3A\u672A\u53D7\u963B\u7684\u4F4D\u79FB \xB7 \u5706\u70B9\u4E3A\u793A\u4F8B\u5BF9\u624B":n.shape==="flash"?"\u865A\u7EBF\u4E3A\u672A\u53D7\u963B\u7684\u4F4D\u79FB \xB7 \u5B9E\u70B9\u4E3A\u8D77\u6B65\u4F4D\u7F6E":"\u4FEF\u89C6\u793A\u610F \xB7 \u2713 \u8303\u56F4\u5185 \xB7 \xD7 \u8303\u56F4\u5916"}var Hl;function I0(){if(Hl)return Hl;let n=document.createElement("dialog");n.className="guild-book",n.setAttribute("aria-labelledby","gb-title"),n.innerHTML=`
    <div class="gb-shell">
      <div class="gb-header">
        <h2 id="gb-title">\u804C\u4E1A\u62DB\u5F0F</h2>
        <button type="button" class="gb-close" aria-label="\u5173\u95ED\u804C\u4E1A\u62DB\u5F0F">
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg>
        </button>
      </div>
      <div class="gb-classes" role="tablist" aria-label="\u804C\u4E1A">
        ${Object.entries(yt).map(([M,w])=>`
          <button type="button" data-kind="${M}" id="gb-kind-${M}" role="tab" aria-controls="gb-profession" style="--gb-kind:${Au[M][0]}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${Au[M][1]}"/></svg>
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
    </div>`,document.body.append(n);let e=M=>n.querySelector(M),t=e(".gb-play"),i=e("input"),s=e(".gb-classes"),r=e(".gb-skills"),o,a,l,c,h,d=Eu,u=0,f=0,g=0,x=0,p=!1;function m(M){u=R0(M,0,c.end),i.value=u;let w=D1(l,c,u);e(".gb-figure-state").textContent=w.label,e(".gb-counter").textContent=ls(u),i.setAttribute("aria-valuetext",ls(u)+"\uFF0C"+w.label),h.zone.classList.toggle("gb-active",w.active),h.zone.classList.toggle("gb-after",w.after),h.caster.classList.toggle("gb-airborne",!!w.airborne),h.caster.setAttribute("transform",`translate(${h.shift+w.x*h.scale} ${h.origin})${w.turn?" rotate(180)":""}`),h.shot.classList.toggle("gb-flying",w.projectile),h.shot.setAttribute("transform",`translate(${h.shift+w.shot*h.scale} ${h.origin})`)}function v(){cancelAnimationFrame(f),f=0,t.textContent=u>=c?.end?"\u21BB \u91CD\u64AD":"\u25B6 \u6162\u653E"}function T(M){if(!n.open){v();return}g||(g=M);let w=x+Math.floor((M-g)*w1/(Mt*1e3));if(w>c.end){v();return}w!==u&&m(w),f=requestAnimationFrame(T)}function y(M,w,_){v(),o=Object.hasOwn(yt,M)?M:"duelist",a=Qn.includes(w)?w:"spell",l=yt[o].skills[a],c=T1(l),n.style.setProperty("--gb-accent",Au[o][0]);for(let z of s.children){let Q=z.dataset.kind===o;z.setAttribute("aria-selected",String(Q)),z.tabIndex=Q?0:-1}if(e("#gb-profession").setAttribute("aria-labelledby","gb-kind-"+o),r.childElementCount===0)for(let z of Qn){let Q=document.createElement("button");Q.type="button",Q.id="gb-skill-"+z,Q.dataset.key=z,Q.setAttribute("role","tab"),Q.setAttribute("aria-controls","gb-detail"),Q.innerHTML="<kbd></kbd><span></span>",r.append(Q)}for(let[z,Q]of[...r.children].entries()){let K=Qn[z]===a;Q.setAttribute("aria-selected",String(K)),Q.tabIndex=K?0:-1,Q.firstElementChild.textContent=d[z],Q.lastElementChild.textContent=yt[o].skills[Qn[z]].name}e("#gb-detail").setAttribute("aria-labelledby","gb-skill-"+a),e(".gb-name kbd").textContent=d[Qn.indexOf(a)],e(".gb-name h3").textContent=l.name;let[A,R,L]=a==="dash"?E0.dash:E0[o][a];e(".gb-intent").textContent=A,e(".gb-tell p").textContent=R,e(".gb-answer p").textContent=L,e(".gb-interactions").textContent=A1(l,d),e(".gb-figure-legend").textContent=U1(l),e(".gb-measures").innerHTML=E1(l).map(z=>`<span>${z}</span>`).join("");let k=c.defense?[ls(l.wind),"\u7ACB\u5373\u751F\u6548"]:c.flash?[ls(l.recovery),"\u7ACB\u5373\u514D\u4F24"]:[ls(l.wind),c.bolt?"\u6309\u4E0B\u5230\u51FA\u5F39":"\u6309\u4E0B\u5230\u5224\u5B9A"],X=[C1(l),k,[ls(l.cooldown),"\u51B7\u5374"]];c.flash||X.splice(2,0,[ls(l.recovery),"\u6536\u62DB"]),e(".gb-stats").innerHTML=X.map(([z,Q])=>`<div><strong>${z}</strong><span>${Q}</span></div>`).join(""),h=L1(l,e(".gb-map")),i.max=c.end;let U=100*l.wind/c.end,H=100*l.recovery/c.end,Z=c.flash?[100,0,0]:[U,H,Math.max(0,100-U-H)];e(".gb-segments").style.gridTemplateColumns=Z.map(z=>z+"%").join(" "),e(".gb-segments").innerHTML=`<i class="${c.defense||c.flash?"gb-window":"gb-wind"}"></i><i class="gb-recovery"></i><i class="gb-flight"></i>`,p=!0,m(l.wind&&!c.defense?l.wind:0),v(),_&&e(_)?.focus()}function S(M,w,_){M.addEventListener("click",A=>{let R=A.target.closest(w);R&&_(R)}),M.addEventListener("keydown",A=>{let R={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1,Home:0,End:0};if(!Object.hasOwn(R,A.key))return;let L=[...M.querySelectorAll(w)],k=L.indexOf(A.target);if(k<0)return;A.preventDefault();let X=(k+R[A.key]+L.length)%L.length;_(L[A.key==="Home"?0:A.key==="End"?L.length-1:X])})}return S(s,"[data-kind]",M=>y(M.dataset.kind,a,"#"+M.id)),S(r,"[data-key]",M=>y(o,M.dataset.key,"#"+M.id)),e(".gb-close").onclick=()=>n.close(),t.onclick=()=>{if(f){v();return}(u>=c.end||p)&&m(0),p=!1,t.textContent="\u2161 \u6682\u505C",x=u,g=0,f=requestAnimationFrame(T)},i.oninput=()=>{p=!1,m(Number(i.value)),v()},n.addEventListener("keydown",M=>M.stopPropagation()),n.addEventListener("keyup",M=>M.stopPropagation()),n.addEventListener("cancel",v),n.addEventListener("close",v),Hl={open(M,w="spell",_=Eu){d=Eu.map((A,R)=>_?.[R]||A),y(M,w),n.open||n.showModal(),n.scrollTop=0,e("#gb-kind-"+o).focus({preventScroll:!0})}},Hl}var _r=n=>(n*Mt).toFixed(2)+"s",io=n=>n.shape==="guard"||n.shape==="shield",P0=n=>n.shape==="bolt"?"\u53D1\u5C04":n.shape==="cross"?"\u6362\u4F4D":n.shape==="jump"?"\u843D\u5730":"\u751F\u6548";function L0(n){if(n.stun)return{label:"\u786C\u76F4",time:n.stun.toFixed(2)+"s",state:"stun",fraction:0};if(n.dash)return{label:"\u95EA\u73B0 \xB7 \u907F\u4F24",time:n.dash.toFixed(2)+"s",state:"active",fraction:n.dash/(ze(n,"dash").recovery*Mt)};let e=n.action,t=ze(n);if(!t)return null;let i=e.wind-e.age,s=ti(n);return i===0&&!io(t)?{label:t.name+" \xB7 "+P0(t),state:"active",time:"\u6B64\u523B",fraction:1}:i<=0?s==="spell"?{label:"\u53EF\u63A5\u76FE\u51B2",time:_r(i+e.recovery),state:"chain",fraction:(i+e.recovery)/e.recovery}:{label:Rs(n)?"\u6536\u62DB \xB7 \u53EF\u95EA\u73B0":"\u6536\u62DB",time:_r(i+e.recovery),state:"recover",fraction:(i+e.recovery)/e.recovery}:io(t)?{label:s==="spell"?"\u683C\u6321 \xB7 \u53EF\u63A5\u76FE\u51B2":t.name+" \xB7 \u9632\u5FA1\u4E2D",time:_r(i),state:s?"chain":"active",fraction:i/e.wind}:{label:t.name+" \xB7 "+(s?"\u53EF\u64A4\u62DB":n.height?"\u817E\u7A7A":P0(t)),time:_r(i),state:s?"chain":"wind",fraction:e.age/e.wind}}function ya(n,e,t,i,s=!0){let r=n.actors[1-e.seat],o=ze(e,t),a=s?i?.angle??e.angle:e.action.angle,l=s?ss(n,e,o,t,a,i?.distance??o.reach,!0):e.action,c=o.retreat?l.landing:e,h=l.target??c,d={q:l,m:o,center:h,origin:c,preview:s,length:o.reach,landing:l.landing};if(o.shape==="flash"){let u=a;d.landing=fn(n,e,u,o.reach),d.note="\u79FB\u52A8 "+We(e,d.landing).toFixed(1)+" \u7C73 \xB7 \u907F\u4F24 "+_r(o.recovery)}else if(o.shape==="cross")d.note="\u843D\u70B9 "+We(e,l.landing).toFixed(1)+" \u7C73 \xB7 \u9014\u4E2D\u53EF\u88AB\u547D\u4E2D";else if(o.shape==="bolt"){let u=oa(n,c,a,o),f=oa(n,c,a,o,r);d.length=u.length,d.pierce=u.penetrated,d.wall=u.end?.cover!=null,d.inZone=f.end?.actor===r.seat;let g=Math.max(0,l.wind-l.age)+f.steps;d.note=d.inZone?(f.penetrated?"\u7A7F\u900F\u540E ":"\u9884\u8BA1 ")+_r(g)+" \u89E6\u53CA\u76EE\u6807":d.wall?"\u63A9\u4F53\u622A\u65AD":"\u504F\u79BB\u76EE\u6807"}else if(io(o))d.note=o.shape==="guard"?"\u67B6\u53CD \xB7 \u8FD1\u8EAB\u8FD8\u51FB\u5708":"\u6B63\u9762\u9632\u5FA1 \xB7 \u84DD\u5F27\u5916\u4E0D\u683C\u6321";else{let u=Dn(e,l,o,r),f=u&&!l.target&&$t(n,e,r);d.inZone=u&&!f,d.note=f?"\u63A9\u4F53\u963B\u6321":u?o.back&&Bi(r,e)?"\u80CC\u8EAB \xB7 \u53EF\u8FFD\u52A0\u4F24\u5BB3":"\u76EE\u6807\u5728\u8303\u56F4\u5185":We(h,r)>o.reach?"\u8D85\u51FA\u8303\u56F4":"\u504F\u79BB\u65B9\u5411",o.shape==="jump"&&!d.inZone&&(d.note="\u7A7A\u5730\u843D\u70B9 "+We(e,l.target).toFixed(1)+" \u7C73"),o.travel&&(d.landing=fn(n,e,a,o.travel),d.inZone&&o.shove&&(d.pushed=fn(n,r,lt(e,r),o.shove),d.slam=We(r,d.pushed)<o.shove-.025,d.landing=fn(n,e,a,Math.min(o.travel,Math.max(0,We(e,d.pushed)-1.12))),d.slam&&(d.note="\u9884\u8BA1\u649E\u5899 \xB7 \u8FFD\u52A0 "+o.wall)))}return d.inZone&&(r.height&&!o.air&&(d.note="\u5BF9\u624B\u817E\u7A7A"),!o.ground&&o.shape!=="circle"&&ei(r,lt(r,c))&&(d.note="\u6B63\u9762\u6709\u76FE")),d}function Xl(n,e,t,i,s,r=!0){let[o,a]=e(t.x,.06,t.z),[l,c]=e(i.x,.06,i.z);n.save(),n.strokeStyle=s,n.lineWidth=2.8,r&&n.setLineDash([9,7]),n.beginPath(),n.moveTo(o,a),n.lineTo(l,c),n.stroke(),n.setLineDash([]),n.translate(l,c),n.rotate(Math.atan2(c-a,l-o)),n.beginPath(),n.moveTo(-12,-6),n.lineTo(0,0),n.lineTo(-12,6),n.stroke(),n.restore()}function N1(n,e,t,i,s){let r=i.reach+(i.width??0);if(!e.obstacles.some(a=>a.hp&&We(a,t)<=r+a.r))return;let o=[];for(let a=0;a<80;a++)o.push(a*Math.PI/40);for(let a of e.obstacles)if(a.hp){let l=Math.asin(Math.min(1,a.r/We(t,a)));for(let c of[-1,1]){let h=s-lt(t,a)+c*l;for(let d of[-1e-4,1e-4])o.push((h+d+Math.PI*4)%(Math.PI*2))}}n.beginPath();for(let a of o.sort((l,c)=>l-c)){let l=is(e,t,s-a,r+.06);n.lineTo(Math.cos(a)*l,Math.sin(a)*l)}n.closePath(),n.clip()}function Wl(n,e,t,i,s,r){let{m:o,q:a,center:l,preview:c,landing:h}=t,[d,u]=s(l.x,.04,l.z),f=s(l.x+1,.04,l.z)[0]-d,g=s(l.x,.04,l.z+1)[1]-u,x=t.preparing?e.seat?"#ff816e":"#73f5ff":c?"#97e5ff":io(o)?"#88d6ff":o.ground?"#ffbf5b":o.pierce?"#86ffc4":a.flank?"#ff6d9c":e.seat?"#ff816e":"#73f5ff",p=c?0:a.age/a.wind;i.save();let[m,v]=s(-ln[0],.04,-ln[1]),[T,y]=s(ln[0],.04,ln[1]);if(i.beginPath(),i.rect(m,v,T-m,y-v),i.clip(),h){let w=o.shape==="cross"?"#ff6994":x;Xl(i,s,e,h,w);let[_,A]=s(h.x,.04,h.z);i.beginPath(),i.ellipse(_,A,f*.48,g*.48,0,0,Math.PI*2),i.strokeStyle=w,i.lineWidth=2.6,i.stroke(),o.shape==="cross"&&!c&&(i.beginPath(),i.ellipse(_,A,f*.64,g*.64,0,-Math.PI/2,(p*2-.5)*Math.PI),i.lineWidth=5,i.strokeStyle="#fff1db",i.stroke())}if(o.shape==="cross"||o.shape==="flash"){i.restore();return}o.shape==="jump"&&Xl(i,s,e,l,x),t.pushed&&Xl(i,s,n.actors[1-e.seat],t.pushed,t.slam?"#ffe785":"#c4ddff"),i.translate(d,u),i.scale(f,g),i.rotate(Math.PI/2-a.angle);let S=new Path2D,M=t.length;if(o.shape==="arc"||o.shape==="shield")S.moveTo(0,0),S.arc(0,0,M,-o.arc,o.arc),S.closePath();else if(o.shape==="line"||o.shape==="bolt"){let w=o.width??xi;o.shape==="bolt"&&!t.wall?(S.moveTo(In,-w),S.lineTo(M,-w),S.arc(M,0,w,-Math.PI/2,Math.PI/2),S.lineTo(In,w),S.arc(In,0,w,Math.PI/2,3*Math.PI/2),S.closePath()):S.rect(0,-w,M,w*2)}else S.arc(0,0,M,0,Math.PI*2);if(!a.target&&!io(o)&&o.shape!=="bolt"&&N1(i,n,l,o,a.angle),i.fillStyle=x,i.globalAlpha=c?.085:o.shape==="bolt"?.055:.09+.08*p,i.fill(S),i.globalAlpha=c?.72:.94,i.lineWidth=2.4/f,i.strokeStyle=x,(c||o.shape==="bolt")&&i.setLineDash([.16,.12]),i.stroke(S),i.setLineDash([]),o.ground){i.save(),i.clip(S),i.globalAlpha=.28,i.lineWidth=.036,i.beginPath();for(let w=-2*M;w<2*M;w+=.56){let _=e.seat?-1:1;i.moveTo(w-M*_,-M),i.lineTo(w+M*_,M)}i.stroke(),i.restore()}if(o.shape==="bolt"){let w=t.pierce?t.pierce.t+In:M;i.lineWidth=.055,i.beginPath(),i.moveTo(0,0),i.lineTo(w,0),i.stroke(),t.pierce&&(i.setLineDash([.25,.15]),i.beginPath(),i.moveTo(w,0),i.lineTo(M,0),i.stroke(),i.setLineDash([])),t.wall&&(i.strokeStyle="#ff9576",i.lineWidth=.1,i.beginPath(),i.moveTo(M,-.4),i.lineTo(M,.4),i.stroke())}if(!c)if(i.strokeStyle=ti(e)?"#ffdd78":"#fff8dc",i.globalAlpha=.95,io(o)){let w=o.arc??Math.PI;i.beginPath(),i.arc(0,0,M,-w,w-2*w*p),i.lineWidth=.1,i.stroke()}else if(o.shape==="bolt"||o.shape==="line"){let w=o.width??xi;i.beginPath(),i.moveTo(M*p,-w),i.lineTo(M*p,w),i.lineWidth=.075,i.stroke()}else p>0&&(i.scale(p,p),i.lineWidth=.067/p,i.stroke(S));if(i.restore(),!c&&o.ground){let w=e.seat?"#ff9276":"#85fff5",_=(e.seat?"P2 ":"P1 ")+o.name,A=Math.max(70,Math.min(i.canvas.width-70,d+(e.seat?1:-1)*Math.min(118,f*M*.68))),R=Math.max(140,Math.min(i.canvas.height-108,u+g*M*.68));i.save(),i.fillStyle="#08161fe8",i.fillRect(A-52,R-16,104,32),i.fillStyle=w,i.fillRect(A-52,R+14,104*(1-p),3),r(_,A,R+6,18,w),i.restore()}if(!c&&t.inZone&&a.wind>=13){let w=n.actors[1-e.seat];if(w.dash||w.height&&!o.air||!o.ground&&o.shape!=="circle"&&(w.guard||ei(w,lt(w,t.origin))))return;let A=n.actors[1-e.seat],[R,L]=s(A.x,.05,A.z);i.save(),i.strokeStyle="#fff5df",i.fillStyle="#ff644d",i.lineWidth=2,i.beginPath(),i.arc(R+f*.92,L,12,0,2*Math.PI),i.fill(),i.stroke(),i.restore(),r("!",R+f*.92,L+7,18,"#fff")}}function F1(n,e){let t=n.actors[1-e.seat],i=Math.atan2(e.vx,e.vz),s=Math.hypot(e.vx,e.vz),r=hr(n,e,i,Math.min(e.remaining,s*.65),e.r,e.pierce,e.passed,t);if(r.end?.actor==null)return null;let o=nn(e,i,r.length),a=Math.max(1,Math.ceil(r.length/(Mt*s))),l=t.dash>0||t.guard>0||ei(t,i+Math.PI);return{at:o,ticks:a,defended:l}}function k1(n,e,t,i){for(let s of n.shots){let r=F1(n,s);if(!r||r.ticks<3)continue;let[o,a]=t(s.x,1,s.z),[l,c]=t(r.at.x,1,r.at.z),h=r.defended?"#9ddaff":"#ffca87";e.save(),e.beginPath(),e.moveTo(o,a),e.lineTo(l,c),e.setLineDash([8,9]),e.strokeStyle=h,e.lineWidth=2,e.stroke(),e.beginPath(),e.setLineDash([]),e.arc(l,c,6,0,Math.PI*2),e.stroke(),r.ticks>=8&&i("\u7EA6 "+_r(r.ticks),(o+l)/2,(a+c)/2-14,17,h),e.restore()}}function D0(n,e,t,i,s,r){k1(n,e,t,i),s&&!n.actors[0].action&&!n.actors[0].dash&&Wl(n,n.actors[0],s,e,t,i);for(let o of n.actors){let a=o.action,l=r?.[o.seat];if(!a&&!o.stun&&l?.prepare){let c=ya(n,o,l.prepare,l);Wl(n,o,{...c,preparing:!0},e,t,i)}if(a&&a.age<a.wind)Wl(n,o,ya(n,o,a.key,null,!1),e,t,i);else if(a&&a.age===a.wind){let c=n.events.find(h=>h.seat===o.seat&&h.type==="swing");if(c){let h={...o,x:c.x,z:c.z},d=ya(n,h,a.key,null,!1);Wl(n,h,{...d,inZone:!1,landing:null,pushed:null},e,t,i)}}o.dash&&o.departure&&Xl(e,t,o.departure,o,o.seat?"#ff816e":"#73f5ff")}}var U0="arena.kazekiri.display.v1",va=[["shadows","\u573A\u666F\u9634\u5F71"],["particles","\u88C5\u9970\u7C92\u5B50"],["trails","\u88C5\u9970\u62D6\u5C3E"],["shake","\u955C\u5934\u9707\u52A8"],["seals","\u88C5\u9970\u6CD5\u9635"]],Ru={low:{label:"\u8F7B\u91CF",detail:"\u4F4E\u5206\u8FA8\u7387",enabled:[]},medium:{label:"\u5747\u8861",detail:"\u4E2D\u7B49\u5206\u8FA8\u7387",enabled:["particles","trails","seals"]},high:{label:"\u9AD8\u753B\u8D28",detail:"\u9AD8\u5206\u8FA8\u7387",enabled:va.map(([n])=>n)}};function N0(n){let e=matchMedia("(prefers-reduced-motion: reduce)"),t=x=>{let p={tier:x};for(let[m]of va)p[m]=Ru[x].enabled.includes(m);return e.matches&&(p.shake=!1,p.trails=!1),p},i;try{i=JSON.parse(localStorage.getItem(U0))}catch{}let s=typeof i?.tier=="string"&&Object.hasOwn(Ru,i.tier)?i.tier:"high",r={};for(let[x]of va)typeof i?.effects?.[x]=="boolean"&&(r[x]=i.effects[x]);let o=document.createElement("dialog");o.id="display-settings",o.setAttribute("aria-labelledby","display-settings-title"),o.setAttribute("aria-describedby","display-settings-note"),o.innerHTML=`
    <div class="display-heading">
      <h2 id="display-settings-title">Dev \u9762\u677F</h2>
      <button type="button" class="display-close" aria-label="\u5173\u95ED Dev \u9762\u677F" autofocus>\xD7</button>
    </div>
    <div class="display-options">
      <fieldset class="display-presets">
        <legend>\u753B\u8D28\u9884\u8BBE <span class="display-custom" hidden>\u5DF2\u5FAE\u8C03</span></legend>
        ${Object.entries(Ru).map(([x,{label:p,detail:m}])=>`
            <label class="display-preset">
              <input type="radio" name="display-tier" value="${x}" />
              <span class="display-preset-mark" aria-hidden="true"></span>
              <b>${p}</b><span class="display-detail">${m}</span>
            </label>`).join("")}
      </fieldset>
      <fieldset class="display-effects">
        <legend>\u7279\u6548</legend>
        ${va.map(([x,p])=>`
            <label class="display-effect">
              <span>${p}</span>
              <input type="checkbox" role="switch" name="${x}" />
              <span class="display-switch" aria-hidden="true"></span>
            </label>`).join("")}
      </fieldset>
    </div>
    <p id="display-settings-note">\u51FA\u62DB\u8303\u56F4\u3001\u5F39\u9053\u548C\u547D\u4E2D\u63D0\u793A\u59CB\u7EC8\u53EF\u89C1\u3002</p>
  `;let a=document.getElementById("devOptions");o.querySelector(".display-options").before(a),a.hidden=!1;let l=o.querySelectorAll(".display-preset input"),c=o.querySelectorAll(".display-effect input"),h=o.querySelector(".display-custom");function d(){let x=t(s),p={...x,...r};for(let m of l)m.checked=m.value===p.tier;for(let m of c)m.checked=p[m.name];h.hidden=va.every(([m])=>x[m]===p[m]),n(p)}function u(){try{localStorage.setItem(U0,JSON.stringify({tier:s,effects:r}))}catch{}d()}for(let x of l)x.addEventListener("click",()=>{s=x.value,r={},u()});for(let x of c)x.addEventListener("change",()=>{let p=x.name;x.checked===t(s)[p]?delete r[p]:r[p]=x.checked,u()});o.querySelector(".display-close").addEventListener("click",()=>o.close());let f=x=>{if(x.target!==o)return!1;let{left:p,right:m,top:v,bottom:T}=o.getBoundingClientRect(),{clientX:y,clientY:S}=x;return y<p||y>m||S<v||S>T},g=!1;return o.addEventListener("pointerdown",x=>{g=f(x)}),o.addEventListener("click",x=>{g&&f(x)&&o.close(),g=!1}),o.addEventListener("keydown",x=>x.stopPropagation()),e.addEventListener("change",d),document.body.append(o),d(),{open(x=!1){document.getElementById("devMatch").hidden=x;for(let p of a.querySelectorAll("a"))p.hidden=x;o.open||o.showModal()}}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var pp=0,df=1,mp=2;var Cr=1,gp=2,Uo=3,Yi=0,Wn=1,Ut=2,Zi=0,$i=1,ui=2,pf=3,mf=4,xp=5;var Rr=100,_p=101,yp=102,vp=103,Mp=104,bp=200,Sp=201,wp=202,Tp=203,gf=204,xf=205,Ap=206,Ep=207,Cp=208,Rp=209,Ip=210,Pp=211,Lp=212,Dp=213,Up=214,gc=0,xc=1,_c=2,Mo=3,yc=4,vc=5,Mc=6,bc=7,_f=0,Np=1,Fp=2,Pi=0,yf=1,vf=2,Mf=3,bf=4,Sf=5,wf=6,Tf=7;var Af=300,Ws=301,Ir=302,jc=303,Qc=304,al=306,Sc=1e3,Vi=1001,wc=1002,Mn=1003,kp=1004;var ll=1005;var wn=1006,eh=1007;var Xs=1008;var $n=1009,Ef=1010,Cf=1011,No=1012,th=1013,Li=1014,vi=1015,Di=1016,nh=1017,ih=1018,Fo=1020,Rf=35902,If=35899,Pf=1021,Lf=1022,Mi=1023,Hi=1026,qs=1027,sh=1028,rh=1029,Ys=1030,oh=1031;var ah=1033,cl=33776,hl=33777,ul=33778,fl=33779,lh=35840,ch=35841,hh=35842,uh=35843,fh=36196,dh=37492,ph=37496,mh=37488,gh=37489,dl=37490,xh=37491,_h=37808,yh=37809,vh=37810,Mh=37811,bh=37812,Sh=37813,wh=37814,Th=37815,Ah=37816,Eh=37817,Ch=37818,Rh=37819,Ih=37820,Ph=37821,Lh=36492,Dh=36494,Uh=36495,Nh=36283,Fh=36284,pl=36285,kh=36286;var La=2300,Tc=2301,pc=2302,ef=2303,tf=2400,nf=2401,sf=2402;var Op=3200;var Oh=0,Bp=1,gs="",Sn="srgb",Da="srgb-linear",Ua="linear",Et="srgb";var mc=7680;var zp=519,Vp=512,Gp=513,Hp=514,Bh=515,Wp=516,Xp=517,zh=518,qp=519,Yp=35044,Ui=35048;var Df="300 es",Ri=2e3,bo=2001;function O1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function B1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zp(){let n=Na("canvas");return n.style.display="block",n}var F0={},So=null;function Uf(...n){let e="THREE."+n.shift();So?So("log",e,...n):console.log(e,...n)}function $p(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function nt(...n){n=$p(n);let e="THREE."+n.shift();if(So)So("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function st(...n){n=$p(n);let e="THREE."+n.shift();if(So)So("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Sr(...n){let e=n.join(" ");e in F0||(F0[e]=!0,nt(...n))}function Jp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Kp={[gc]:xc,[_c]:Mc,[yc]:bc,[Mo]:vc,[xc]:gc,[Mc]:_c,[bc]:yc,[vc]:Mo},Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],k0=1234567,Ca=Math.PI/180,wo=180/Math.PI;function Pr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function dt(n,e,t){return Math.max(e,Math.min(t,n))}function Nf(n,e){return(n%e+e)%e}function z1(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function V1(n,e,t){return n!==e?(t-n)/(e-n):0}function Ra(n,e,t){return(1-t)*n+t*e}function G1(n,e,t,i){return Ra(n,e,1-Math.exp(-t*i))}function H1(n,e=1){return e-Math.abs(Nf(n,e*2)-e)}function W1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function X1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function q1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Y1(n,e){return n+Math.random()*(e-n)}function Z1(n){return n*(.5-Math.random())}function $1(n){n!==void 0&&(k0=n);let e=k0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function J1(n){return n*Ca}function K1(n){return n*wo}function j1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Q1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ex(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function tx(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),d=r((e-i)/2),u=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*d,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Gn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ko={DEG2RAD:Ca,RAD2DEG:wo,generateUUID:Pr,clamp:dt,euclideanModulo:Nf,mapLinear:z1,inverseLerp:V1,lerp:Ra,damp:G1,pingpong:H1,smoothstep:W1,smootherstep:X1,randInt:q1,randFloat:Y1,randFloatSpread:Z1,seededRandom:$1,degToRad:J1,radToDeg:K1,isPowerOfTwo:j1,ceilPowerOfTwo:Q1,floorPowerOfTwo:ex,setQuaternionFromProperEuler:tx,normalize:Gn,denormalize:yo},Ce=class n{static{n.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(d!==x||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*x;p<0&&(u=-u,f=-f,g=-g,x=-x,p=-p);let m=1-a;if(p<.9995){let v=Math.acos(p),T=Math.sin(v);m=Math.sin(m*v)/T,a=Math.sin(a*v)/T,l=l*m+u*a,c=c*m+f*a,h=h*m+g*a,d=d*m+x*a}else{l=l*m+u*a,c=c*m+f*a,h=h*m+g*a,d=d*m+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-a*f,e[t+2]=c*g+h*f+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{static{n.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(O0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(O0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Iu.copy(this).projectOnVector(e),this.sub(Iu)}reflect(e){return this.sub(Iu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Iu=new B,O0=new Tn,rt=class n{static{n.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],x=s[0],p=s[3],m=s[6],v=s[1],T=s[4],y=s[7],S=s[2],M=s[5],w=s[8];return r[0]=o*x+a*v+l*S,r[3]=o*p+a*T+l*M,r[6]=o*m+a*y+l*w,r[1]=c*x+h*v+d*S,r[4]=c*p+h*T+d*M,r[7]=c*m+h*y+d*w,r[2]=u*x+f*v+g*S,r[5]=u*p+f*T+g*M,r[8]=u*m+f*y+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=t*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pu.makeScale(e,t)),this}rotate(e){return Sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pu.makeRotation(-e)),this}translate(e,t){return Sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pu=new rt,B0=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),z0=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nx(){let n={enabled:!0,workingColorSpace:Da,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(s.r=vo(s.r),s.g=vo(s.g),s.b=vo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?Ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Sr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Sr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Da]:{primaries:e,whitePoint:i,transfer:Ua,toXYZ:B0,fromXYZ:z0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:B0,fromXYZ:z0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}var gt=nx();function ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var so,Ac=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{so===void 0&&(so=Na("canvas")),so.width=e.width,so.height=e.height;let s=so.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=so}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Na("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ps(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ps(t[i]/255)*255):t[i]=ps(t[i]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ix=0,To=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=Pr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lu(s[o].image)):r.push(Lu(s[o]))}else r=Lu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Lu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ac.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var sx=0,Du=new B,Hn=class n extends Wi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Vi,s=Vi,r=wn,o=Xs,a=Mi,l=$n,c=n.DEFAULT_ANISOTROPY,h=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=Pr(),this.name="",this.source=new To(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Du).x}get height(){return this.source.getSize(Du).y}get depth(){return this.source.getSize(Du).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sc:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case wc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sc:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case wc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Af;Hn.DEFAULT_ANISOTROPY=1;var Kt=class n{static{n.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,y=(f+1)/2,S=(m+1)/2,M=(h+u)/4,w=(d+x)/4,_=(g+p)/4;return T>y&&T>S?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=M/i,r=w/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=_/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=w/r,s=_/r),this.set(i,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ec=class extends Wi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new Hn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new To(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends Ec{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fa=class extends Hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cc=class extends Hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Lt=class n{static{n.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,h,d,u,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,d,u,f,g,x,p)}set(e,t,i,s,r,o,a,l,c,h,d,u,f,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ro.setFromMatrixColumn(e,0).length(),r=1/ro.setFromMatrixColumn(e,1).length(),o=1/ro.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,g=a*h,x=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,x=c*d;t[0]=u+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,x=c*d;t[0]=u-x*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,g=a*h,x=a*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-x*d}else if(e.order==="XZY"){let u=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rx,e,ox)}lookAt(e,t,i){let s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),Ps.crossVectors(i,si),Ps.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Ps.crossVectors(i,si)),Ps.normalize(),ql.crossVectors(si,Ps),s[0]=Ps.x,s[4]=ql.x,s[8]=si.x,s[1]=Ps.y,s[5]=ql.y,s[9]=si.y,s[2]=Ps.z,s[6]=ql.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],x=i[6],p=i[10],m=i[14],v=i[3],T=i[7],y=i[11],S=i[15],M=s[0],w=s[4],_=s[8],A=s[12],R=s[1],L=s[5],k=s[9],X=s[13],U=s[2],H=s[6],Z=s[10],z=s[14],Q=s[3],K=s[7],D=s[11],V=s[15];return r[0]=o*M+a*R+l*U+c*Q,r[4]=o*w+a*L+l*H+c*K,r[8]=o*_+a*k+l*Z+c*D,r[12]=o*A+a*X+l*z+c*V,r[1]=h*M+d*R+u*U+f*Q,r[5]=h*w+d*L+u*H+f*K,r[9]=h*_+d*k+u*Z+f*D,r[13]=h*A+d*X+u*z+f*V,r[2]=g*M+x*R+p*U+m*Q,r[6]=g*w+x*L+p*H+m*K,r[10]=g*_+x*k+p*Z+m*D,r[14]=g*A+x*X+p*z+m*V,r[3]=v*M+T*R+y*U+S*Q,r[7]=v*w+T*L+y*H+S*K,r[11]=v*_+T*k+y*Z+S*D,r[15]=v*A+T*X+y*z+S*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15],v=l*f-c*u,T=a*f-c*d,y=a*u-l*d,S=o*f-c*h,M=o*u-l*h,w=o*d-a*h;return t*(x*v-p*T+m*y)-i*(g*v-p*S+m*M)+s*(g*T-x*S+m*w)-r*(g*y-x*M+p*w)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],v=t*a-i*o,T=t*l-s*o,y=t*c-r*o,S=i*l-s*a,M=i*c-r*a,w=s*c-r*l,_=h*x-d*g,A=h*p-u*g,R=h*m-f*g,L=d*p-u*x,k=d*m-f*x,X=u*m-f*p,U=v*X-T*k+y*L+S*R-M*A+w*_;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/U;return e[0]=(a*X-l*k+c*L)*H,e[1]=(s*k-i*X-r*L)*H,e[2]=(x*w-p*M+m*S)*H,e[3]=(u*M-d*w-f*S)*H,e[4]=(l*R-o*X-c*A)*H,e[5]=(t*X-s*R+r*A)*H,e[6]=(p*y-g*w-m*T)*H,e[7]=(h*w-u*y+f*T)*H,e[8]=(o*k-a*R+c*_)*H,e[9]=(i*R-t*k-r*_)*H,e[10]=(g*M-x*y+m*v)*H,e[11]=(d*y-h*M-f*v)*H,e[12]=(a*A-o*L-l*_)*H,e[13]=(t*L-i*A+s*_)*H,e[14]=(x*T-g*S-p*v)*H,e[15]=(h*S-d*T+u*v)*H,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,x=o*h,p=o*d,m=a*d,v=l*c,T=l*h,y=l*d,S=i.x,M=i.y,w=i.z;return s[0]=(1-(x+m))*S,s[1]=(f+y)*S,s[2]=(g-T)*S,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(u+m))*M,s[6]=(p+v)*M,s[7]=0,s[8]=(g+T)*w,s[9]=(p-v)*w,s[10]=(1-(u+x))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=ro.set(s[0],s[1],s[2]).length(),a=ro.set(s[4],s[5],s[6]).length(),l=ro.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ai.copy(this);let c=1/o,h=1/a,d=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=d,Ai.elements[9]*=d,Ai.elements[10]*=d,t.setFromRotationMatrix(Ai),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Ri,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Ri)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===bo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ri,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Ri)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===bo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ro=new B,Ai=new Lt,rx=new B(0,0,0),ox=new B(1,1,1),Ps=new B,ql=new B,si=new B,V0=new Lt,G0=new Tn,ms=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return V0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(V0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return G0.setFromEuler(this),this.setFromQuaternion(G0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ms.DEFAULT_ORDER="XYZ";var Ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ax=0,H0=new B,oo=new Tn,cs=new Lt,Yl=new B,Ma=new B,lx=new B,cx=new Tn,W0=new B(1,0,0),X0=new B(0,1,0),q0=new B(0,0,1),Y0={type:"added"},hx={type:"removed"},ao={type:"childadded",child:null},Uu={type:"childremoved",child:null},Dt=class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new ms,i=new Tn,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new rt}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oo.setFromAxisAngle(e,t),this.quaternion.multiply(oo),this}rotateOnWorldAxis(e,t){return oo.setFromAxisAngle(e,t),this.quaternion.premultiply(oo),this}rotateX(e){return this.rotateOnAxis(W0,e)}rotateY(e){return this.rotateOnAxis(X0,e)}rotateZ(e){return this.rotateOnAxis(q0,e)}translateOnAxis(e,t){return H0.copy(e).applyQuaternion(this.quaternion),this.position.add(H0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(W0,e)}translateY(e){return this.translateOnAxis(X0,e)}translateZ(e){return this.translateOnAxis(q0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yl.copy(e):Yl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(Ma,Yl,this.up):cs.lookAt(Yl,Ma,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),oo.setFromRotationMatrix(cs),this.quaternion.premultiply(oo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Y0),ao.child=e,this.dispatchEvent(ao),ao.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hx),Uu.child=e,this.dispatchEvent(Uu),Uu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cs.multiply(e.parent.matrixWorld)),e.applyMatrix4(cs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Y0),ao.child=e,this.dispatchEvent(ao),ao.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,e,lx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,cx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Dt.DEFAULT_UP=new B(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pt=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ux={type:"move"},Eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ux)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},Zl={h:0,s:0,l:0};function Nu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Fe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=gt.workingColorSpace){if(e=Nf(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Nu(o,r,e+1/3),this.g=Nu(o,r,e),this.b=Nu(o,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=Sn){function i(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){let i=jp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=vo(e.r),this.g=vo(e.g),this.b=vo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return gt.workingToColorSpace(Nn.copy(this),e),Math.round(dt(Nn.r*255,0,255))*65536+Math.round(dt(Nn.g*255,0,255))*256+Math.round(dt(Nn.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Nn.copy(this),t);let i=Nn.r,s=Nn.g,r=Nn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=Sn){gt.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,i=Nn.g,s=Nn.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ls),this.setHSL(Ls.h+e,Ls.s+t,Ls.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ls),e.getHSL(Zl);let i=Ra(Ls.h,Zl.h,t),s=Ra(Ls.s,Zl.s,t),r=Ra(Ls.l,Zl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new Fe;Fe.NAMES=jp;var ka=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ms,this.environmentIntensity=1,this.environmentRotation=new ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new B,hs=new B,Fu=new B,us=new B,lo=new B,co=new B,Z0=new B,ku=new B,Ou=new B,Bu=new B,zu=new Kt,Vu=new Kt,Gu=new Kt,Fs=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ei.subVectors(e,t),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ei.subVectors(s,t),hs.subVectors(i,t),Fu.subVectors(e,t);let o=Ei.dot(Ei),a=Ei.dot(hs),l=Ei.dot(Fu),c=hs.dot(hs),h=hs.dot(Fu),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,us)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,us.x),l.addScaledVector(o,us.y),l.addScaledVector(a,us.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return zu.setScalar(0),Vu.setScalar(0),Gu.setScalar(0),zu.fromBufferAttribute(e,t),Vu.fromBufferAttribute(e,i),Gu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(zu,r.x),o.addScaledVector(Vu,r.y),o.addScaledVector(Gu,r.z),o}static isFrontFacing(e,t,i,s){return Ei.subVectors(i,t),hs.subVectors(e,t),Ei.cross(hs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),Ei.cross(hs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;lo.subVectors(s,i),co.subVectors(r,i),ku.subVectors(e,i);let l=lo.dot(ku),c=co.dot(ku);if(l<=0&&c<=0)return t.copy(i);Ou.subVectors(e,s);let h=lo.dot(Ou),d=co.dot(Ou);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(lo,o);Bu.subVectors(e,r);let f=lo.dot(Bu),g=co.dot(Bu);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(co,a);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Z0.subVectors(r,s),a=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Z0,a);let m=1/(p+x+u);return o=x*m,a=u*m,t.copy(i).addScaledVector(lo,o).addScaledVector(co,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xi=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ci):Ci.fromBufferAttribute(r,o),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$l.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$l.copy(i.boundingBox)),$l.applyMatrix4(e.matrixWorld),this.union($l)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ba),Jl.subVectors(this.max,ba),ho.subVectors(e.a,ba),uo.subVectors(e.b,ba),fo.subVectors(e.c,ba),Ds.subVectors(uo,ho),Us.subVectors(fo,uo),yr.subVectors(ho,fo);let t=[0,-Ds.z,Ds.y,0,-Us.z,Us.y,0,-yr.z,yr.y,Ds.z,0,-Ds.x,Us.z,0,-Us.x,yr.z,0,-yr.x,-Ds.y,Ds.x,0,-Us.y,Us.x,0,-yr.y,yr.x,0];return!Hu(t,ho,uo,fo,Jl)||(t=[1,0,0,0,1,0,0,0,1],!Hu(t,ho,uo,fo,Jl))?!1:(Kl.crossVectors(Ds,Us),t=[Kl.x,Kl.y,Kl.z],Hu(t,ho,uo,fo,Jl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fs=[new B,new B,new B,new B,new B,new B,new B,new B],Ci=new B,$l=new Xi,ho=new B,uo=new B,fo=new B,Ds=new B,Us=new B,yr=new B,ba=new B,Jl=new B,Kl=new B,vr=new B;function Hu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){vr.fromArray(n,r);let a=s.x*Math.abs(vr.x)+s.y*Math.abs(vr.y)+s.z*Math.abs(vr.z),l=e.dot(vr),c=t.dot(vr),h=i.dot(vr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hn=new B,jl=new Ce,fx=0,Ot=class extends Wi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Yp,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)jl.fromBufferAttribute(this,t),jl.applyMatrix3(e),this.setXY(t,jl.x,jl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=yo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Gn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Gn(t,this.array),i=Gn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Gn(t,this.array),i=Gn(i,this.array),s=Gn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Gn(t,this.array),i=Gn(i,this.array),s=Gn(s,this.array),r=Gn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Oa=class extends Ot{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ba=class extends Ot{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var et=class extends Ot{constructor(e,t,i){super(new Float32Array(e),t,i)}},dx=new Xi,Sa=new B,Wu=new B,ks=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):dx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sa.subVectors(e,this.center);let t=Sa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Sa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sa.copy(e.center).add(Wu)),this.expandByPoint(Sa.copy(e.center).sub(Wu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},px=0,_i=new Lt,Xu=new Dt,po=new B,ri=new Xi,wa=new Xi,vn=new B,bt=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(O1(e)?Ba:Oa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,i){return _i.makeTranslation(e,t,i),this.applyMatrix4(_i),this}scale(e,t,i){return _i.makeScale(e,t,i),this.applyMatrix4(_i),this}lookAt(e){return Xu.lookAt(e),Xu.updateMatrix(),this.applyMatrix4(Xu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];wa.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(ri.min,wa.min),ri.expandByPoint(vn),vn.addVectors(ri.max,wa.max),ri.expandByPoint(vn)):(ri.expandByPoint(wa.min),ri.expandByPoint(wa.max))}ri.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)vn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(vn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vn.fromBufferAttribute(a,c),l&&(po.fromBufferAttribute(e,c),vn.add(po)),s=Math.max(s,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ot(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let _=0;_<i.count;_++)a[_]=new B,l[_]=new B;let c=new B,h=new B,d=new B,u=new Ce,f=new Ce,g=new Ce,x=new B,p=new B;function m(_,A,R){c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,R),u.fromBufferAttribute(r,_),f.fromBufferAttribute(r,A),g.fromBufferAttribute(r,R),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(L),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[_].add(x),a[A].add(x),a[R].add(x),l[_].add(p),l[A].add(p),l[R].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let _=0,A=v.length;_<A;++_){let R=v[_],L=R.start,k=R.count;for(let X=L,U=L+k;X<U;X+=3)m(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let T=new B,y=new B,S=new B,M=new B;function w(_){S.fromBufferAttribute(s,_),M.copy(S);let A=a[_];T.copy(A),T.sub(S.multiplyScalar(S.dot(A))).normalize(),y.crossVectors(M,A);let L=y.dot(l[_])<0?-1:1;o.setXYZW(_,T.x,T.y,T.z,L)}for(let _=0,A=v.length;_<A;++_){let R=v[_],L=R.start,k=R.count;for(let X=L,U=L+k;X<U;X+=3)w(e.getX(X+0)),w(e.getX(X+1)),w(e.getX(X+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,d=new B;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),x=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new Ot(u,h,d)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var qu=new B,mx=new B,gx=new rt,oi=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=qu.subVectors(i,t).cross(mx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(qu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||gx.getNormalMatrix(e),s=this.coplanarPoint(qu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xx=0,Os=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Pr(),this.name="",this.type="Material",this.blending=$i,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gf,this.blendDst=xf,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mc,this.stencilZFail=mc,this.stencilZPass=mc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new oi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ds=new B,Yu=new B,Ql=new B,ec=new B,za=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Yu.copy(e).add(t).multiplyScalar(.5),Ql.copy(t).sub(e).normalize(),ec.copy(this.origin).sub(Yu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ql),a=ec.dot(this.direction),l=-ec.dot(Ql),c=ec.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Yu).addScaledVector(Ql,u),f}intersectSphere(e,t){if(e.radius<0)return null;ds.subVectors(e.center,this.origin);let i=ds.dot(this.direction),s=ds.dot(ds)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,g=t.x-o.x,x=t.y-o.y,p=t.z-o.z,m=i.x-o.x,v=i.y-o.y,T=i.z-o.z,y=Math.abs(l),S=Math.abs(c),M=Math.abs(h),w,_,A,R,L,k,X,U,H,Z,z,Q;if(y>=S&&y>=M?(A=l,k=d,H=g,Q=m,l>=0?(w=c,_=h,R=u,L=f,X=x,U=p,Z=v,z=T):(w=h,_=c,R=f,L=u,X=p,U=x,Z=T,z=v)):S>=M?(A=c,k=u,H=x,Q=v,c>=0?(w=h,_=l,R=f,L=d,X=p,U=g,Z=T,z=m):(w=l,_=h,R=d,L=f,X=g,U=p,Z=m,z=T)):(A=h,k=f,H=p,Q=T,h>=0?(w=l,_=c,R=d,L=u,X=g,U=x,Z=m,z=v):(w=c,_=l,R=u,L=d,X=x,U=g,Z=v,z=m)),A===0)return null;let K=w/A,D=_/A,V=1/A,W=R-K*k,oe=L-D*k,Te=X-K*H,q=U-D*H,te=Z-K*Q,N=z-D*Q,G=te*q-N*Te,P=W*N-oe*te,ce=Te*oe-q*W;if(s){if(G<0||P<0||ce<0)return null}else if((G<0||P<0||ce<0)&&(G>0||P>0||ce>0))return null;let fe=G+P+ce;if(fe===0)return null;let Me=V*(G*k+P*H+ce*Q);return(fe>0?Me<0:Me>0)?null:this.at(Me/fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class extends Os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.combine=_f,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$0=new Lt,Mr=new za,tc=new ks,J0=new B,nc=new B,ic=new B,sc=new B,Zu=new B,rc=new B,K0=new B,oc=new B,ft=class extends Dt{constructor(e=new bt,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){rc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Zu.fromBufferAttribute(d,e),o?rc.addScaledVector(Zu,h):rc.addScaledVector(Zu.sub(t),h))}t.add(rc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(r),Mr.copy(e.ray).recast(e.near),!(tc.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(tc,J0)===null||Mr.origin.distanceToSquared(J0)>(e.far-e.near)**2))&&($0.copy(r).invert(),Mr.copy(e.ray).applyMatrix4($0),!(i.boundingBox!==null&&Mr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Mr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),T=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,S=T;y<S;y+=3){let M=a.getX(y),w=a.getX(y+1),_=a.getX(y+2);s=ac(this,m,e,i,c,h,d,M,w,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=a.getX(p),T=a.getX(p+1),y=a.getX(p+2);s=ac(this,o,e,i,c,h,d,v,T,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,S=T;y<S;y+=3){let M=y,w=y+1,_=y+2;s=ac(this,m,e,i,c,h,d,M,w,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=p,T=p+1,y=p+2;s=ac(this,o,e,i,c,h,d,v,T,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function _x(n,e,t,i,s,r,o,a){let l;if(e.side===Wn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Yi,a),l===null)return null;oc.copy(a),oc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(oc);return c<t.near||c>t.far?null:{distance:c,point:oc.clone(),object:n}}function ac(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,nc),n.getVertexPosition(l,ic),n.getVertexPosition(c,sc);let h=_x(n,e,t,i,nc,ic,sc,K0);if(h){let d=new B;Fs.getBarycoord(K0,nc,ic,sc,d),s&&(h.uv=Fs.getInterpolatedAttribute(s,a,l,c,d,new Ce)),r&&(h.uv1=Fs.getInterpolatedAttribute(r,a,l,c,d,new Ce)),o&&(h.normal=Fs.getInterpolatedAttribute(o,a,l,c,d,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new B,materialIndex:0};Fs.getNormal(nc,ic,sc,u.normal),h.face=u,h.barycoord=d}return h}var Va=class extends Hn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Mn,h=Mn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Co=class extends Ot{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mo=new Lt,j0=new Lt,lc=[],Q0=new Xi,yx=new Lt,Ta=new ft,Aa=new ks,ai=class extends ft{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Co(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,yx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),Q0.copy(e.boundingBox).applyMatrix4(mo),this.boundingBox.union(Q0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ks),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),Aa.copy(e.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(Aa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ta.geometry=this.geometry,Ta.material=this.material,Ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(i),e.ray.intersectsSphere(Aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mo),j0.multiplyMatrices(i,mo),Ta.matrixWorld=j0,Ta.raycast(e,lc);for(let o=0,a=lc.length;o<a;o++){let l=lc[o];l.instanceId=r,l.object=this,t.push(l)}lc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Co(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Va(new Float32Array(s*this.count),s,this.count,sh,vi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},br=new ks,vx=new Ce(.5,.5),cc=new B,Ro=class{constructor(e=new oi,t=new oi,i=new oi,s=new oi,r=new oi,o=new oi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ri,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],T=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,f-h,m-g,S-v).normalize(),s[1].setComponents(c+o,f+h,m+g,S+v).normalize(),s[2].setComponents(c+a,f+d,m+x,S+T).normalize(),s[3].setComponents(c-a,f-d,m-x,S-T).normalize(),i)s[4].setComponents(l,u,p,y).normalize(),s[5].setComponents(c-l,f-u,m-p,S-y).normalize();else if(s[4].setComponents(c-l,f-u,m-p,S-y).normalize(),t===Ri)s[5].setComponents(c+l,f+u,m+p,S+y).normalize();else if(t===bo)s[5].setComponents(l,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){br.center.set(0,0,0);let t=vx.distanceTo(e.center);return br.radius=.7071067811865476+t,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(cc.x=s.normal.x>0?e.max.x:e.min.x,cc.y=s.normal.y>0?e.max.y:e.min.y,cc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ga=class extends Hn{constructor(e=[],t=Ws,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wr=class extends Hn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bs=class extends Hn{constructor(e,t,i=Li,s,r,o,a=Mn,l=Mn,c,h=Hi,d=1){if(h!==Hi&&h!==qs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new To(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Rc=class extends Bs{constructor(e,t=Li,i=Ws,s,r,o=Mn,a=Mn,l,c=Hi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ha=class extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fn=class n extends bt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(d,2));function g(x,p,m,v,T,y,S,M,w,_,A){let R=y/w,L=S/_,k=y/2,X=S/2,U=M/2,H=w+1,Z=_+1,z=0,Q=0,K=new B;for(let D=0;D<Z;D++){let V=D*L-X;for(let W=0;W<H;W++){let oe=W*R-k;K[x]=oe*v,K[p]=V*T,K[m]=U,c.push(K.x,K.y,K.z),K[x]=0,K[p]=0,K[m]=M>0?1:-1,h.push(K.x,K.y,K.z),d.push(W/w),d.push(1-D/_),z+=1}}for(let D=0;D<_;D++)for(let V=0;V<w;V++){let W=u+V+H*D,oe=u+V+H*(D+1),Te=u+(V+1)+H*(D+1),q=u+(V+1)+H*D;l.push(W,oe,q),l.push(oe,Te,q),Q+=6}a.addGroup(f,Q,A),f+=Q,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Wa=class n extends bt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new B,h=new Ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=i+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},An=class n extends bt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,x=[],p=i/2,m=0;v(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(f,2));function v(){let y=new B,S=new B,M=0,w=(t-e)/i;for(let _=0;_<=r;_++){let A=[],R=_/r,L=R*(t-e)+e;for(let k=0;k<=s;k++){let X=k/s,U=X*l+a,H=Math.sin(U),Z=Math.cos(U);S.x=L*H,S.y=-R*i+p,S.z=L*Z,d.push(S.x,S.y,S.z),y.set(H,w,Z).normalize(),u.push(y.x,y.y,y.z),f.push(X,1-R),A.push(g++)}x.push(A)}for(let _=0;_<s;_++)for(let A=0;A<r;A++){let R=x[A][_],L=x[A+1][_],k=x[A+1][_+1],X=x[A][_+1];(e>0||A!==0)&&(h.push(R,L,X),M+=3),(t>0||A!==r-1)&&(h.push(L,k,X),M+=3)}c.addGroup(m,M,0),m+=M}function T(y){let S=g,M=new Ce,w=new B,_=0,A=y===!0?e:t,R=y===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),g++;let L=g;for(let k=0;k<=s;k++){let U=k/s*l+a,H=Math.cos(U),Z=Math.sin(U);w.x=A*Z,w.y=p*R,w.z=A*H,d.push(w.x,w.y,w.z),u.push(0,R,0),M.x=H*.5+.5,M.y=Z*.5*R+.5,f.push(M.x,M.y),g++}for(let k=0;k<s;k++){let X=S+k,U=L+k;y===!0?h.push(U,U+1,X):h.push(U+1,U,X),_+=3}c.addGroup(m,_,y===!0?1:2),m+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xa=class n extends An{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Io=class n extends bt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(r.slice(),3)),this.setAttribute("uv",new et(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let T=new B,y=new B,S=new B;for(let M=0;M<t.length;M+=3)f(t[M+0],T),f(t[M+1],y),f(t[M+2],S),l(T,y,S,v)}function l(v,T,y,S){let M=S+1,w=[];for(let _=0;_<=M;_++){w[_]=[];let A=v.clone().lerp(y,_/M),R=T.clone().lerp(y,_/M),L=M-_;for(let k=0;k<=L;k++)k===0&&_===M?w[_][k]=A:w[_][k]=A.clone().lerp(R,k/L)}for(let _=0;_<M;_++)for(let A=0;A<2*(M-_)-1;A++){let R=Math.floor(A/2);A%2===0?(u(w[_][R+1]),u(w[_+1][R]),u(w[_][R])):(u(w[_][R+1]),u(w[_+1][R+1]),u(w[_+1][R]))}}function c(v){let T=new B;for(let y=0;y<r.length;y+=3)T.x=r[y+0],T.y=r[y+1],T.z=r[y+2],T.normalize().multiplyScalar(v),r[y+0]=T.x,r[y+1]=T.y,r[y+2]=T.z}function h(){let v=new B;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let y=p(v)/2/Math.PI+.5,S=m(v)/Math.PI+.5;o.push(y,1-S)}g(),d()}function d(){for(let v=0;v<o.length;v+=6){let T=o[v+0],y=o[v+2],S=o[v+4],M=Math.max(T,y,S),w=Math.min(T,y,S);M>.9&&w<.1&&(T<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,T){let y=v*3;T.x=e[y+0],T.y=e[y+1],T.z=e[y+2]}function g(){let v=new B,T=new B,y=new B,S=new B,M=new Ce,w=new Ce,_=new Ce;for(let A=0,R=0;A<r.length;A+=9,R+=6){v.set(r[A+0],r[A+1],r[A+2]),T.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),M.set(o[R+0],o[R+1]),w.set(o[R+2],o[R+3]),_.set(o[R+4],o[R+5]),S.copy(v).add(T).add(y).divideScalar(3);let L=p(S);x(M,R+0,v,L),x(w,R+2,T,L),x(_,R+4,y,L)}}function x(v,T,y,S){S<0&&v.x===1&&(o[T]=v.x-1),y.x===0&&y.z===0&&(o[T]=S/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ce:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new B,s=[],r=[],o=[],a=new B,l=new Lt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(dt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(dt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Po=class extends li{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ce){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ic=class extends Po{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ff(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var ep=new B,tp=new B,$u=new Ff,Ju=new Ff,Ku=new Ff,Pc=class extends li{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new B){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(tp.subVectors(s[0],s[1]).add(s[0]),c=tp);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ep.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ep),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),$u.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,x,p),Ju.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,x,p),Ku.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&($u.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ju.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ku.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set($u.calc(l),Ju.calc(l),Ku.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function np(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Mx(n,e){let t=1-n;return t*t*e}function bx(n,e){return 2*(1-n)*n*e}function Sx(n,e){return n*n*e}function Ia(n,e,t,i){return Mx(n,e)+bx(n,t)+Sx(n,i)}function wx(n,e){let t=1-n;return t*t*t*e}function Tx(n,e){let t=1-n;return 3*t*t*n*e}function Ax(n,e){return 3*(1-n)*n*n*e}function Ex(n,e){return n*n*n*e}function Pa(n,e,t,i,s){return wx(n,e)+Tx(n,t)+Ax(n,i)+Ex(n,s)}var qa=class extends li{constructor(e=new Ce,t=new Ce,i=new Ce,s=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ce){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Pa(e,s.x,r.x,o.x,a.x),Pa(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lc=class extends li{constructor(e=new B,t=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Pa(e,s.x,r.x,o.x,a.x),Pa(e,s.y,r.y,o.y,a.y),Pa(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ya=class extends li{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dc=class extends li{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends li{constructor(e=new Ce,t=new Ce,i=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ce){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ia(e,s.x,r.x,o.x),Ia(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uc=class extends li{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ia(e,s.x,r.x,o.x),Ia(e,s.y,r.y,o.y),Ia(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(np(a,l.x,c.x,h.x,d.x),np(a,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ce().fromArray(s))}return this}},rf=Object.freeze({__proto__:null,ArcCurve:Ic,CatmullRomCurve3:Pc,CubicBezierCurve:qa,CubicBezierCurve3:Lc,EllipseCurve:Po,LineCurve:Ya,LineCurve3:Dc,QuadraticBezierCurve:Za,QuadraticBezierCurve3:Uc,SplineCurve:$a}),Nc=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rf[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new rf[s.type]().fromJSON(s))}return this}},Ja=class extends Nc{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ya(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Za(this.currentPoint.clone(),new Ce(e,t),new Ce(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new qa(this.currentPoint.clone(),new Ce(e,t),new Ce(i,s),new Ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new $a(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Po(e,t,i,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ii=class extends Ja{constructor(e){super(e),this.uuid=Pr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ja().fromJSON(s))}return this}};function Cx(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Qp(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Dx(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let h=a,d=l;for(let u=t;u<s;u+=t){let f=n[u],g=n[u+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Ka(r,o,t,a,l,c,0),o}function Qp(n,e,t,i,s){let r;if(s===Wx(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=ip(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=ip(o/i|0,n[o],n[o+1],r);return r&&Lo(r,r.next)&&(Qa(r),r=r.next),r}function Tr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Lo(t,t.next)||tn(t.prev,t,t.next)===0)){if(Qa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ka(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Ox(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Ix(n,i,s,r):Rx(n)){e.push(l.i,n.i,c.i),Qa(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Px(Tr(n),e),Ka(n,e,t,i,s,r,2)):o===2&&Lx(n,e,t,i,s,r):Ka(Tr(n),e,t,i,s,r,1);break}}}function Rx(n){let e=n.prev,t=n,i=n.next;if(tn(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Ea(s,a,r,l,o,c,g.x,g.y)&&tn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ix(n,e,t,i){let s=n.prev,r=n,o=n.next;if(tn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),g=Math.min(h,d,u),x=Math.max(a,l,c),p=Math.max(h,d,u),m=of(f,g,e,t,i),v=of(x,p,e,t,i),T=n.prevZ,y=n.nextZ;for(;T&&T.z>=m&&y&&y.z<=v;){if(T.x>=f&&T.x<=x&&T.y>=g&&T.y<=p&&T!==s&&T!==o&&Ea(a,h,l,d,c,u,T.x,T.y)&&tn(T.prev,T,T.next)>=0||(T=T.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Ea(a,h,l,d,c,u,y.x,y.y)&&tn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;T&&T.z>=m;){if(T.x>=f&&T.x<=x&&T.y>=g&&T.y<=p&&T!==s&&T!==o&&Ea(a,h,l,d,c,u,T.x,T.y)&&tn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Ea(a,h,l,d,c,u,y.x,y.y)&&tn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Px(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Lo(i,s)&&tm(i,t,t.next,s)&&ja(i,s)&&ja(s,i)&&(e.push(i.i,t.i,s.i),Qa(t),Qa(t.next),t=n=s),t=t.next}while(t!==n);return Tr(t)}function Lx(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vx(o,a)){let l=nm(o,a);o=Tr(o,o.next),l=Tr(l,l.next),Ka(o,e,t,i,s,r,0),Ka(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Dx(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Qp(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(zx(c))}s.sort(Ux);for(let r=0;r<s.length;r++)t=Nx(s[r],t);return t}function Ux(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Nx(n,e){let t=Fx(n,e);if(!t)return e;let i=nm(t,n);return Tr(i,i.next),Tr(t,t.next)}function Fx(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Lo(n,t))return t;do{if(Lo(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&em(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);ja(t,n)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&kx(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function kx(n,e){return tn(n.prev,n,e.prev)<0&&tn(e.next,n,n.next)<0}function Ox(n,e,t,i){let s=n;do s.z===0&&(s.z=of(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Bx(s)}function Bx(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function of(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function zx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function em(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Ea(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&em(n,e,t,i,s,r,o,a)}function Vx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Gx(n,e)&&(ja(n,e)&&ja(e,n)&&Hx(n,e)&&(tn(n.prev,n,e.prev)||tn(n,e.prev,e))||Lo(n,e)&&tn(n.prev,n,n.next)>0&&tn(e.prev,e,e.next)>0)}function tn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Lo(n,e){return n.x===e.x&&n.y===e.y}function tm(n,e,t,i){let s=uc(tn(n,e,t)),r=uc(tn(n,e,i)),o=uc(tn(t,i,n)),a=uc(tn(t,i,e));return!!(s!==r&&o!==a||s===0&&hc(n,t,e)||r===0&&hc(n,i,e)||o===0&&hc(t,n,i)||a===0&&hc(t,e,i))}function hc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function uc(n){return n>0?1:n<0?-1:0}function Gx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&tm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ja(n,e){return tn(n.prev,n,n.next)<0?tn(n,e,n.next)>=0&&tn(n,n.prev,e)>=0:tn(n,e,n.prev)<0||tn(n,n.next,e)<0}function Hx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function nm(n,e){let t=af(n.i,n.x,n.y),i=af(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function ip(n,e,t,i){let s=af(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Qa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function af(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wx(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var lf=class{static triangulate(e,t,i=2){return Cx(e,t,i)}},Gi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];sp(e),rp(i,e);let o=e.length;t.forEach(sp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,rp(i,t[l]);let a=lf.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function sp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function rp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ar=class n extends bt{constructor(e=new Ii([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new et(s,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Xx,T,y=!1,S,M,w,_;if(m){T=m.getSpacedPoints(h),y=!0,u=!1;let ae=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,ae),M=new B,w=new B,_=new B}u||(p=0,f=0,g=0,x=0);let A=a.extractPoints(c),R=A.shape,L=A.holes;if(!Gi.isClockWise(R)){R=R.reverse();for(let ae=0,se=L.length;ae<se;ae++){let le=L[ae];Gi.isClockWise(le)&&(L[ae]=le.reverse())}}function X(ae){let le=10000000000000001e-36,de=ae[0];for(let _e=1;_e<=ae.length;_e++){let me=_e%ae.length,F=ae[me],J=F.x-de.x,re=F.y-de.y,I=J*J+re*re,ie=Math.max(Math.abs(F.x),Math.abs(F.y),Math.abs(de.x),Math.abs(de.y)),we=le*ie*ie;if(I<=we){ae.splice(me,1),_e--;continue}de=F}}X(R),L.forEach(X);let U=L.length,H=R;for(let ae=0;ae<U;ae++){let se=L[ae];R=R.concat(se)}function Z(ae,se,le){return se||st("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(se,le)}let z=R.length;function Q(ae,se,le){let de,_e,me,F=ae.x-se.x,J=ae.y-se.y,re=le.x-ae.x,I=le.y-ae.y,ie=F*F+J*J,we=F*I-J*re;if(Math.abs(we)>Number.EPSILON){let E=Math.sqrt(ie),b=Math.sqrt(re*re+I*I),O=se.x-J/E,Y=se.y+F/E,ee=le.x-I/b,ye=le.y+re/b,ve=((ee-O)*I-(ye-Y)*re)/(F*I-J*re);de=O+F*ve-ae.x,_e=Y+J*ve-ae.y;let pe=de*de+_e*_e;if(pe<=2)return new Ce(de,_e);me=Math.sqrt(pe/2)}else{let E=!1;F>Number.EPSILON?re>Number.EPSILON&&(E=!0):F<-Number.EPSILON?re<-Number.EPSILON&&(E=!0):Math.sign(J)===Math.sign(I)&&(E=!0),E?(de=-J,_e=F,me=Math.sqrt(ie)):(de=F,_e=J,me=Math.sqrt(ie/2))}return new Ce(de/me,_e/me)}let K=[];for(let ae=0,se=H.length,le=se-1,de=ae+1;ae<se;ae++,le++,de++)le===se&&(le=0),de===se&&(de=0),K[ae]=Q(H[ae],H[le],H[de]);let D=[],V,W=K.concat();for(let ae=0,se=U;ae<se;ae++){let le=L[ae];V=[];for(let de=0,_e=le.length,me=_e-1,F=de+1;de<_e;de++,me++,F++)me===_e&&(me=0),F===_e&&(F=0),V[de]=Q(le[de],le[me],le[F]);D.push(V),W=W.concat(V)}let oe;if(p===0)oe=Gi.triangulateShape(H,L);else{let ae=[],se=[];for(let le=0;le<p;le++){let de=le/p,_e=f*Math.cos(de*Math.PI/2),me=g*Math.sin(de*Math.PI/2)+x;for(let F=0,J=H.length;F<J;F++){let re=Z(H[F],K[F],me);P(re.x,re.y,-_e),de===0&&ae.push(re)}for(let F=0,J=U;F<J;F++){let re=L[F];V=D[F];let I=[];for(let ie=0,we=re.length;ie<we;ie++){let E=Z(re[ie],V[ie],me);P(E.x,E.y,-_e),de===0&&I.push(E)}de===0&&se.push(I)}}oe=Gi.triangulateShape(ae,se)}let Te=oe.length,q=g+x;for(let ae=0;ae<z;ae++){let se=u?Z(R[ae],W[ae],q):R[ae];y?(w.copy(S.normals[0]).multiplyScalar(se.x),M.copy(S.binormals[0]).multiplyScalar(se.y),_.copy(T[0]).add(w).add(M),P(_.x,_.y,_.z)):P(se.x,se.y,0)}for(let ae=1;ae<=h;ae++)for(let se=0;se<z;se++){let le=u?Z(R[se],W[se],q):R[se];y?(w.copy(S.normals[ae]).multiplyScalar(le.x),M.copy(S.binormals[ae]).multiplyScalar(le.y),_.copy(T[ae]).add(w).add(M),P(_.x,_.y,_.z)):P(le.x,le.y,d/h*ae)}for(let ae=p-1;ae>=0;ae--){let se=ae/p,le=f*Math.cos(se*Math.PI/2),de=g*Math.sin(se*Math.PI/2)+x;for(let _e=0,me=H.length;_e<me;_e++){let F=Z(H[_e],K[_e],de);P(F.x,F.y,d+le)}for(let _e=0,me=L.length;_e<me;_e++){let F=L[_e];V=D[_e];for(let J=0,re=F.length;J<re;J++){let I=Z(F[J],V[J],de);y?P(I.x,I.y+T[h-1].y,T[h-1].x+le):P(I.x,I.y,d+le)}}}te(),N();function te(){let ae=s.length/3;if(u){let se=0,le=z*se;for(let de=0;de<Te;de++){let _e=oe[de];ce(_e[2]+le,_e[1]+le,_e[0]+le)}se=h+p*2,le=z*se;for(let de=0;de<Te;de++){let _e=oe[de];ce(_e[0]+le,_e[1]+le,_e[2]+le)}}else{for(let se=0;se<Te;se++){let le=oe[se];ce(le[2],le[1],le[0])}for(let se=0;se<Te;se++){let le=oe[se];ce(le[0]+z*h,le[1]+z*h,le[2]+z*h)}}i.addGroup(ae,s.length/3-ae,0)}function N(){let ae=s.length/3,se=0;G(H,se),se+=H.length;for(let le=0,de=L.length;le<de;le++){let _e=L[le];G(_e,se),se+=_e.length}i.addGroup(ae,s.length/3-ae,1)}function G(ae,se){let le=ae.length;for(;--le>=0;){let de=le,_e=le-1;_e<0&&(_e=ae.length-1);for(let me=0,F=h+p*2;me<F;me++){let J=z*me,re=z*(me+1),I=se+de+J,ie=se+_e+J,we=se+_e+re,E=se+de+re;fe(I,ie,we,E)}}}function P(ae,se,le){l.push(ae),l.push(se),l.push(le)}function ce(ae,se,le){Me(ae),Me(se),Me(le);let de=s.length/3,_e=v.generateTopUV(i,s,de-3,de-2,de-1);Se(_e[0]),Se(_e[1]),Se(_e[2])}function fe(ae,se,le,de){Me(ae),Me(se),Me(de),Me(se),Me(le),Me(de);let _e=s.length/3,me=v.generateSideWallUV(i,s,_e-6,_e-3,_e-2,_e-1);Se(me[0]),Se(me[1]),Se(me[3]),Se(me[1]),Se(me[2]),Se(me[3])}function Me(ae){s.push(l[ae*3+0]),s.push(l[ae*3+1]),s.push(l[ae*3+2])}function Se(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return qx(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new rf[s.type]().fromJSON(s)),new n(i,e.options)}},Xx={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new Ce(r,o),new Ce(a,l),new Ce(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ce(o,1-l),new Ce(c,1-d),new Ce(u,1-g),new Ce(x,1-m)]:[new Ce(a,1-l),new Ce(h,1-d),new Ce(f,1-g),new Ce(p,1-m)]}};function qx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ci=class n extends Io{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var En=class n extends Io{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},sn=class n extends bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let v=m*u-o;for(let T=0;T<c;T++){let y=T*d-r;g.push(y,-v,0),x.push(0,0,1),p.push(T/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let T=v+c*m,y=v+c*(m+1),S=v+1+c*(m+1),M=v+1+c*m;f.push(T,y,M),f.push(y,S,M)}this.setIndex(f),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},qi=class n extends bt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new B,g=new Ce;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let m=r+p/i*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let x=0;x<s;x++){let p=x*(i+1);for(let m=0;m<i;m++){let v=m+p,T=v,y=v+i+1,S=v+i+2,M=v+1;a.push(T,y,M),a.push(y,S,M)}}this.setIndex(a),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},el=class n extends bt{constructor(e=new Ii([new Ce(0,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(r,3)),this.setAttribute("uv",new et(o,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;Gi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let v=g[p];Gi.isClockWise(v)===!0&&(g[p]=v.reverse())}let x=Gi.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let v=g[p];f=f.concat(v)}for(let p=0,m=f.length;p<m;p++){let v=f[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,m=x.length;p<m;p++){let v=x[p],T=v[0]+d,y=v[1]+d,S=v[2]+d;i.push(T,y,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Yx(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function Yx(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Er=class n extends bt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new B,u=new B,f=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let v=[],T=m/i,y=o+T*a,S=e*Math.cos(y),M=Math.sqrt(e*e-S*S),w=0;m===0&&o===0?w=.5/t:m===i&&l===Math.PI&&(w=-.5/t);for(let _=0;_<=t;_++){let A=_/t,R=s+A*r;d.x=-M*Math.cos(R),d.y=S,d.z=M*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(A+w,1-T),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let T=h[m][v+1],y=h[m][v],S=h[m+1][v],M=h[m+1][v+1];(m!==0||o>0)&&f.push(T,y,M),(m!==i-1||l<Math.PI)&&f.push(y,S,M)}this.setIndex(f),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},tl=class n extends Io{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},yi=class n extends bt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new B,f=new B,g=new B;for(let x=0;x<=i;x++){let p=o+x/i*a;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){let m=(s+1)*x+p-1,v=(s+1)*(x-1)+p-1,T=(s+1)*(x-1)+p,y=(s+1)*x+p;l.push(m,v,y),l.push(v,T,y)}this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Lr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(op(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(op(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function On(n){let e={};for(let t=0;t<n.length;t++){let i=Lr(n[t]);for(let s in i)e[s]=i[s]}return e}function op(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Zx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function kf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var im={clone:Lr,merge:On},$x=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends Os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$x,this.fragmentShader=Jx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lr(e.uniforms),this.uniformsGroups=Zx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Kt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Lt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fc=class extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kn=class extends Os{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oh,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var kc=class extends Os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oc=class extends Os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function go(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ju(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var zs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bc=class extends zs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tf,endingEnd:tf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nf:r=e,a=2*t-i;break;case sf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case nf:o=e,l=2*i-t;break;case sf:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),x=g*g,p=x*g,m=-u*p+2*u*x-u*g,v=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*g+1,T=(-1-f)*p+(1.5+f)*x+.5*g,y=f*p-f*x;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+v*o[c+S]+T*o[l+S]+y*o[d+S];return r}},zc=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Vc=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Gc=class extends zs{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-t)/(s-t),x=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*g;return r}let u=a*2,f=e-1;for(let g=0;g!==a;++g){let x=o[c+g],p=o[l+g],m=f*u+g*2,v=d[m],T=d[m+1],y=e*u+g*2,S=h[y],M=h[y+1],w=jx(i,t,v,S,s);r[g]=sm(w,x,T,M,p)}return r}};function sm(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Kx(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function jx(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=sm(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Kx(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var hi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=go(t,this.TimeBufferType),this.values=go(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:go(e.times,Array),values:go(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ju(e.settings)&&(i.settings={inTangents:go(e.settings.inTangents,Array),outTangents:go(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Gc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case La:t=this.InterpolantFactoryMethodDiscrete;break;case Tc:t=this.InterpolantFactoryMethodLinear;break;case pc:t=this.InterpolantFactoryMethodSmooth;break;case ef:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return nt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return La;case this.InterpolantFactoryMethodLinear:return Tc;case this.InterpolantFactoryMethodSmooth:return pc;case this.InterpolantFactoryMethodBezier:return ef}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ju(this.settings)&&(ap(this.settings.inTangents,e),ap(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){st("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&B1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===pc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let x=t[d+g];if(x!==t[u+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ju(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ap(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Tc;var Vs=class extends hi{constructor(e,t,i){super(e,t,i)}};Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=La;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends hi{constructor(e,t,i,s){super(e,t,i,s)}};Hc.prototype.ValueTypeName="color";var Wc=class extends hi{constructor(e,t,i,s){super(e,t,i,s)}};Wc.prototype.ValueTypeName="number";var Xc=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Tn.slerpFlat(r,0,o,c-a,o,c,l);return r}},nl=class extends hi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Xc(this.times,this.values,this.getValueSize(),e)}};nl.prototype.ValueTypeName="quaternion";nl.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends hi{constructor(e,t,i){super(e,t,i)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=La;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends hi{constructor(e,t,i,s){super(e,t,i,s)}};qc.prototype.ValueTypeName="vector";var Yc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rm=new Yc,Zc=class{constructor(e){this.manager=e!==void 0?e:rm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Zc.DEFAULT_MATERIAL_NAME="__DEFAULT";var il=class extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},sl=class extends il{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qu=new Lt,lp=new B,cp=new B,$c=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ro,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lp.setFromMatrixPosition(e.matrixWorld),t.position.copy(lp),cp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Qu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Qu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===bo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Qu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fc=new B,dc=new Tn,zi=new B,rl=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fc,dc,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,dc,zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(fc,dc,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,dc,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ns=new B,hp=new Ce,up=new Ce,Yn=class extends rl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z)}getViewSize(e,t){return this.getViewBounds(e,hp,up),t.subVectors(up,hp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ca*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Hs=class extends rl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cf=class extends $c{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Do=class extends il{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new cf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var xo=-90,_o=1,Jc=class extends Dt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yn(xo,_o,e,t);s.layers=this.layers,this.add(s);let r=new Yn(xo,_o,e,t);r.layers=this.layers,this.add(r);let o=new Yn(xo,_o,e,t);o.layers=this.layers,this.add(o);let a=new Yn(xo,_o,e,t);a.layers=this.layers,this.add(a);let l=new Yn(xo,_o,e,t);l.layers=this.layers,this.add(l);let c=new Yn(xo,_o,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Kc=class extends Yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Of="\\[\\]\\.:\\/",Qx=new RegExp("["+Of+"]","g"),Bf="[^"+Of+"]",e_="[^"+Of.replace("\\.","")+"]",t_=/((?:WC+[\/:])*)/.source.replace("WC",Bf),n_=/(WCOD+)?/.source.replace("WCOD",e_),i_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bf),s_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bf),r_=new RegExp("^"+t_+n_+i_+s_+"$"),o_=["material","materials","bones","map"],hf=class{constructor(e,t,i){let s=i||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},qt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qx,"")}static parseTrackName(e){let t=r_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);o_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=hf;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v3=new Float32Array(1);var fp=new Lt,ol=class{constructor(e,t,i=0,s=1/0){this.ray=new za(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):st("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fp),this}intersectObject(e,t=!0,i=[]){return uf(e,this,i,t),i.sort(dp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)uf(e[s],this,i,t);return i.sort(dp),i}};function dp(n,e){return n.distance-e.distance}function uf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)uf(r[o],e,t,!0)}}var ff=class n{static{n.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function zf(n,e,t,i){let s=a_(i);switch(t){case Pf:return n*e;case sh:return n*e/s.components*s.byteLength;case rh:return n*e/s.components*s.byteLength;case Ys:return n*e*2/s.components*s.byteLength;case oh:return n*e*2/s.components*s.byteLength;case Lf:return n*e*3/s.components*s.byteLength;case Mi:return n*e*4/s.components*s.byteLength;case ah:return n*e*4/s.components*s.byteLength;case cl:case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ul:case fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ch:case uh:return Math.max(n,16)*Math.max(e,8)/4;case lh:case hh:return Math.max(n,8)*Math.max(e,8)/2;case fh:case dh:case mh:case gh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ph:case dl:case xh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _h:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case vh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Th:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ah:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ch:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Rh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ih:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ph:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Lh:case Dh:case Uh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Nh:case Fh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case pl:case kh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function a_(n){switch(n){case $n:case Ef:return{byteLength:1,components:1};case No:case Cf:case Di:return{byteLength:2,components:1};case nh:case ih:return{byteLength:2,components:4};case Li:case th:case vi:return{byteLength:4,components:1};case Rf:case If:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Em(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function p_(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var m_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g_=`#ifdef USE_ALPHAHASH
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
#endif`,x_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,__=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M_=`#ifdef USE_AOMAP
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
#endif`,b_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S_=`#ifdef USE_BATCHING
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
#endif`,w_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C_=`#ifdef USE_IRIDESCENCE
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
#endif`,R_=`#ifdef USE_BUMPMAP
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
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,F_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,k_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,O_=`#define PI 3.141592653589793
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
} // validated`,B_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,z_=`vec3 transformedNormal = objectNormal;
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
#endif`,V_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X_="gl_FragColor = linearToOutputTexel( gl_FragColor );",q_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y_=`#ifdef USE_ENVMAP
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
#endif`,Z_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,$_=`#ifdef USE_ENVMAP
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
#endif`,J_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K_=`#ifdef USE_ENVMAP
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
#endif`,j_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ey=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ty=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ny=`#ifdef USE_GRADIENTMAP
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
}`,iy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,oy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ay=`#ifdef USE_ENVMAP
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
#endif`,ly=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fy=`PhysicalMaterial material;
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
#endif`,dy=`uniform sampler2D dfgLUT;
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
}`,py=`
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
#endif`,my=`#if defined( RE_IndirectDiffuse )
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
#endif`,gy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xy=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,_y=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,My=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,by=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ty=`#if defined( USE_POINTS_UV )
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
#endif`,Ay=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ey=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ry=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Iy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Py=`#ifdef USE_MORPHTARGETS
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
#endif`,Ly=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ky=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Oy=`#ifdef USE_NORMALMAP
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
#endif`,By=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$y=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ev=`float getShadowMask() {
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
}`,tv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,iv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sv=`#ifdef USE_SKINNING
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
#endif`,rv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ov=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,av=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cv=`#ifdef USE_TRANSMISSION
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
#endif`,hv=`#ifdef USE_TRANSMISSION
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gv=`uniform sampler2D t2D;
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
}`,xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_v=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`#include <common>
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
}`,bv=`#if DEPTH_PACKING == 3200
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
}`,Sv=`#define DISTANCE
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
}`,wv=`#define DISTANCE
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`uniform float scale;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Rv=`#include <common>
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Pv=`#define LAMBERT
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
}`,Lv=`#define LAMBERT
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
}`,Dv=`#define MATCAP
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
}`,Uv=`#define MATCAP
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
}`,Nv=`#define NORMAL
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
}`,Fv=`#define NORMAL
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
}`,kv=`#define PHONG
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
}`,Ov=`#define PHONG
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
}`,Bv=`#define STANDARD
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
}`,zv=`#define STANDARD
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
}`,Vv=`#define TOON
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
}`,Gv=`#define TOON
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
}`,Hv=`uniform float size;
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Xv=`#include <common>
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
}`,qv=`uniform vec3 color;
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
}`,Yv=`uniform float rotation;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:m_,alphahash_pars_fragment:g_,alphamap_fragment:x_,alphamap_pars_fragment:__,alphatest_fragment:y_,alphatest_pars_fragment:v_,aomap_fragment:M_,aomap_pars_fragment:b_,batching_pars_vertex:S_,batching_vertex:w_,begin_vertex:T_,beginnormal_vertex:A_,bsdfs:E_,iridescence_fragment:C_,bumpmap_pars_fragment:R_,clipping_planes_fragment:I_,clipping_planes_pars_fragment:P_,clipping_planes_pars_vertex:L_,clipping_planes_vertex:D_,color_fragment:U_,color_pars_fragment:N_,color_pars_vertex:F_,color_vertex:k_,common:O_,cube_uv_reflection_fragment:B_,defaultnormal_vertex:z_,displacementmap_pars_vertex:V_,displacementmap_vertex:G_,emissivemap_fragment:H_,emissivemap_pars_fragment:W_,colorspace_fragment:X_,colorspace_pars_fragment:q_,envmap_fragment:Y_,envmap_common_pars_fragment:Z_,envmap_pars_fragment:$_,envmap_pars_vertex:J_,envmap_physical_pars_fragment:ay,envmap_vertex:K_,fog_vertex:j_,fog_pars_vertex:Q_,fog_fragment:ey,fog_pars_fragment:ty,gradientmap_pars_fragment:ny,lightmap_pars_fragment:iy,lights_lambert_fragment:sy,lights_lambert_pars_fragment:ry,lights_pars_begin:oy,lights_toon_fragment:ly,lights_toon_pars_fragment:cy,lights_phong_fragment:hy,lights_phong_pars_fragment:uy,lights_physical_fragment:fy,lights_physical_pars_fragment:dy,lights_fragment_begin:py,lights_fragment_maps:my,lights_fragment_end:gy,lightprobes_pars_fragment:xy,logdepthbuf_fragment:_y,logdepthbuf_pars_fragment:yy,logdepthbuf_pars_vertex:vy,logdepthbuf_vertex:My,map_fragment:by,map_pars_fragment:Sy,map_particle_fragment:wy,map_particle_pars_fragment:Ty,metalnessmap_fragment:Ay,metalnessmap_pars_fragment:Ey,morphinstance_vertex:Cy,morphcolor_vertex:Ry,morphnormal_vertex:Iy,morphtarget_pars_vertex:Py,morphtarget_vertex:Ly,normal_fragment_begin:Dy,normal_fragment_maps:Uy,normal_pars_fragment:Ny,normal_pars_vertex:Fy,normal_vertex:ky,normalmap_pars_fragment:Oy,clearcoat_normal_fragment_begin:By,clearcoat_normal_fragment_maps:zy,clearcoat_pars_fragment:Vy,iridescence_pars_fragment:Gy,opaque_fragment:Hy,packing:Wy,premultiplied_alpha_fragment:Xy,project_vertex:qy,dithering_fragment:Yy,dithering_pars_fragment:Zy,roughnessmap_fragment:$y,roughnessmap_pars_fragment:Jy,shadowmap_pars_fragment:Ky,shadowmap_pars_vertex:jy,shadowmap_vertex:Qy,shadowmask_pars_fragment:ev,skinbase_vertex:tv,skinning_pars_vertex:nv,skinning_vertex:iv,skinnormal_vertex:sv,specularmap_fragment:rv,specularmap_pars_fragment:ov,tonemapping_fragment:av,tonemapping_pars_fragment:lv,transmission_fragment:cv,transmission_pars_fragment:hv,uv_pars_fragment:uv,uv_pars_vertex:fv,uv_vertex:dv,worldpos_vertex:pv,background_vert:mv,background_frag:gv,backgroundCube_vert:xv,backgroundCube_frag:_v,cube_vert:yv,cube_frag:vv,depth_vert:Mv,depth_frag:bv,distance_vert:Sv,distance_frag:wv,equirect_vert:Tv,equirect_frag:Av,linedashed_vert:Ev,linedashed_frag:Cv,meshbasic_vert:Rv,meshbasic_frag:Iv,meshlambert_vert:Pv,meshlambert_frag:Lv,meshmatcap_vert:Dv,meshmatcap_frag:Uv,meshnormal_vert:Nv,meshnormal_frag:Fv,meshphong_vert:kv,meshphong_frag:Ov,meshphysical_vert:Bv,meshphysical_frag:zv,meshtoon_vert:Vv,meshtoon_frag:Gv,points_vert:Hv,points_frag:Wv,shadow_vert:Xv,shadow_frag:qv,sprite_vert:Yv,sprite_frag:Zv},ke={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new B},probesMax:{value:new B},probesResolution:{value:new B}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Ki={basic:{uniforms:On([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:On([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:On([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:On([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:On([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Fe(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:On([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:On([ke.points,ke.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:On([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:On([ke.common,ke.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:On([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:On([ke.sprite,ke.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:On([ke.common,ke.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:On([ke.lights,ke.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Ki.physical={uniforms:On([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Vh={r:0,b:0,g:0},$v=new Lt,Cm=new rt;Cm.set(-1,0,0,0,1,0,0,0,1);function Jv(n,e,t,i,s,r){let o=new Fe(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){let y=v.backgroundBlurriness>0;T=e.get(T,y)}return T}function g(v){let T=!1,y=f(v);y===null?p(o,a):y&&y.isColor&&(p(y,1),T=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,T){let y=f(T);y&&(y.isCubeTexture||y.mapping===al)?(c===void 0&&(c=new ft(new Fn(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Lr(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($v.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cm),c.material.toneMapped=gt.getTransfer(y.colorSpace)!==Et,(h!==y||d!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ft(new sn(2,2),new rn({name:"BackgroundMaterial",uniforms:Lr(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=gt.getTransfer(y.colorSpace)!==Et,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,T){v.getRGB(Vh,kf(n)),t.buffers.color.setClear(Vh.r,Vh.g,Vh.b,T,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,T=1){o.set(v),a=T,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:g,addToRenderList:x,dispose:m}}function Kv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(L,k,X,U,H){let Z=!1,z=d(L,U,X,k);r!==z&&(r=z,c(r.object)),Z=f(L,U,X,H),Z&&g(L,U,X,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(L,k,X,U),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function d(L,k,X,U){let H=U.wireframe===!0,Z=i[k.id];Z===void 0&&(Z={},i[k.id]=Z);let z=L.isInstancedMesh===!0?L.id:0,Q=Z[z];Q===void 0&&(Q={},Z[z]=Q);let K=Q[X.id];K===void 0&&(K={},Q[X.id]=K);let D=K[H];return D===void 0&&(D=u(l()),K[H]=D),D}function u(L){let k=[],X=[],U=[];for(let H=0;H<t;H++)k[H]=0,X[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:X,attributeDivisors:U,object:L,attributes:{},index:null}}function f(L,k,X,U){let H=r.attributes,Z=k.attributes,z=0,Q=X.getAttributes();for(let K in Q)if(Q[K].location>=0){let V=H[K],W=Z[K];if(W===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(W=L.instanceColor)),V===void 0||V.attribute!==W||W&&V.data!==W.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function g(L,k,X,U){let H={},Z=k.attributes,z=0,Q=X.getAttributes();for(let K in Q)if(Q[K].location>=0){let V=Z[K];V===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(V=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(V=L.instanceColor));let W={};W.attribute=V,V&&V.data&&(W.data=V.data),H[K]=W,z++}r.attributes=H,r.attributesNum=z,r.index=U}function x(){let L=r.newAttributes;for(let k=0,X=L.length;k<X;k++)L[k]=0}function p(L){m(L,0)}function m(L,k){let X=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;X[L]=1,U[L]===0&&(n.enableVertexAttribArray(L),U[L]=1),H[L]!==k&&(n.vertexAttribDivisor(L,k),H[L]=k)}function v(){let L=r.newAttributes,k=r.enabledAttributes;for(let X=0,U=k.length;X<U;X++)k[X]!==L[X]&&(n.disableVertexAttribArray(X),k[X]=0)}function T(L,k,X,U,H,Z,z){z===!0?n.vertexAttribIPointer(L,k,X,H,Z):n.vertexAttribPointer(L,k,X,U,H,Z)}function y(L,k,X,U){x();let H=U.attributes,Z=X.getAttributes(),z=k.defaultAttributeValues;for(let Q in Z){let K=Z[Q];if(K.location>=0){let D=H[Q];if(D===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(D=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(D=L.instanceColor)),D!==void 0){let V=D.normalized,W=D.itemSize,oe=e.get(D);if(oe===void 0)continue;let Te=oe.buffer,q=oe.type,te=oe.bytesPerElement,N=q===n.INT||q===n.UNSIGNED_INT||D.gpuType===th;if(D.isInterleavedBufferAttribute){let G=D.data,P=G.stride,ce=D.offset;if(G.isInstancedInterleavedBuffer){for(let fe=0;fe<K.locationSize;fe++)m(K.location+fe,G.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let fe=0;fe<K.locationSize;fe++)p(K.location+fe);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let fe=0;fe<K.locationSize;fe++)T(K.location+fe,W/K.locationSize,q,V,P*te,(ce+W/K.locationSize*fe)*te,N)}else{if(D.isInstancedBufferAttribute){for(let G=0;G<K.locationSize;G++)m(K.location+G,D.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let G=0;G<K.locationSize;G++)p(K.location+G);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let G=0;G<K.locationSize;G++)T(K.location+G,W/K.locationSize,q,V,W*te,W/K.locationSize*G*te,N)}}else if(z!==void 0){let V=z[Q];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(K.location,V);break;case 3:n.vertexAttrib3fv(K.location,V);break;case 4:n.vertexAttrib4fv(K.location,V);break;default:n.vertexAttrib1fv(K.location,V)}}}}v()}function S(){A();for(let L in i){let k=i[L];for(let X in k){let U=k[X];for(let H in U){let Z=U[H];for(let z in Z)h(Z[z].object),delete Z[z];delete U[H]}}delete i[L]}}function M(L){if(i[L.id]===void 0)return;let k=i[L.id];for(let X in k){let U=k[X];for(let H in U){let Z=U[H];for(let z in Z)h(Z[z].object),delete Z[z];delete U[H]}}delete i[L.id]}function w(L){for(let k in i){let X=i[k];for(let U in X){let H=X[U];if(H[L.id]===void 0)continue;let Z=H[L.id];for(let z in Z)h(Z[z].object),delete Z[z];delete H[L.id]}}}function _(L){for(let k in i){let X=i[k],U=L.isInstancedMesh===!0?L.id:0,H=X[U];if(H!==void 0){for(let Z in H){let z=H[Z];for(let Q in z)h(z[Q].object),delete z[Q];delete H[Z]}delete X[U],Object.keys(X).length===0&&delete i[k]}}}function A(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:_,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function jv(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Qv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Mi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let _=w===Di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==$n&&w!==vi&&!_&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:y,maxSamples:S,samples:M}}function eM(n){let e=this,t=null,i=0,s=!1,r=!1,o=new oi,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,T=v*4,y=m.clippingState||null;l.value=y,y=h(g,u,T,f);for(let S=0;S!==T;++S)y[S]=t[S];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,y=f;T!==x;++T,y+=4)o.copy(d[T]).applyMatrix4(v,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var Bo=4,tM=6,nM=20,iM=256,ml=new Hs,om=new Fe,Vf=null,Gf=0,Hf=0,Wf=!1,sM=new B,Dr=new B,Hh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=sM}=r;Vf=this._renderer.getRenderTarget(),Gf=this._renderer.getActiveCubeFace(),Hf=this._renderer.getActiveMipmapLevel(),Wf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Vf,Gf,Hf),this._renderer.xr.enabled=Wf,e.scissorTest=!1,Oo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ws||e.mapping===Ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vf=this._renderer.getRenderTarget(),Gf=this._renderer.getActiveCubeFace(),Hf=this._renderer.getActiveMipmapLevel(),Wf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:Di,format:Mi,colorSpace:Da,depthBuffer:!1},s=am(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=am(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=rM(r)),this._blurMaterial=aM(r,e,t),this._ggxMaterial=oM(r,e,t)}return s}_compileMaterial(e){let t=new ft(new bt,e);this._renderer.compile(t,ml)}_sceneToCubeUV(e,t,i,s,r){let l=new Yn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(om),d.toneMapping=Pi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ft(new Fn,new St({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,p=x.material,m=!1,v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,m=!0):(p.color.copy(om),m=!0);for(let T=0;T<6;T++){let y=T%3;y===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):y===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let S=this._cubeSize;Oo(s,y*S,T>2?S:0,S,S),d.setRenderTarget(s),m&&d.render(x,l),d.render(e,l)}d.toneMapping=f,d.autoClear=u,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ws||e.mapping===Ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Oo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ml)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,f=d*u,{_lodMax:g}=this,x=this._sizeLods[i],p=3*x*(i>g-Bo?i-g+Bo:0),m=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,Oo(r,p,m,3*x,2*x),s.setRenderTarget(r),s.render(a,ml),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,Oo(e,p,m,3*x,2*x),s.setRenderTarget(e),s.render(a,ml)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,o),this._blurPass(r,e,i,i,o)}_blurPass(e,t,i,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-Bo?s-this._lodMax+Bo:0),u=4*(this._cubeSize-h);Oo(t,d,u,3*h,2*h),o.setRenderTarget(t),o.render(l,ml)}};function rM(n){let e=[],t=[],i=n,s=n-Bo+1+tM;for(let r=0;r<s;r++){let o=Math.pow(2,i);e.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,f=3,g=new Float32Array(f*u*d),x=new Float32Array(f*u*d);for(let m=0;m<d;m++){let v=m%3*2/3-1,T=m>2?0:-1,y=[v,T,0,v+2/3,T,0,v+2/3,T+1,0,v,T,0,v+2/3,T+1,0,v,T+1,0];g.set(y,f*u*m);for(let S=0;S<u;S++){let M=h[S*2]*2-1,w=h[S*2+1]*2-1;m===0?Dr.set(1,w,M):m===1?Dr.set(-M,1,-w):m===2?Dr.set(-M,w,1):m===3?Dr.set(-1,w,-M):m===4?Dr.set(-M,-1,w):Dr.set(M,w,-1),Dr.toArray(x,(m*u+S)*f)}}let p=new bt;p.setAttribute("position",new Ot(g,f)),p.setAttribute("outputDirection",new Ot(x,f)),t.push(new ft(p,null)),i>Bo&&i--}return{lodMeshes:t,sizeLods:e}}function am(n,e,t){let i=new Zn(n,e,t);return i.texture.mapping=al,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Oo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function oM(n,e,t){return new rn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:iM,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:qh(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function aM(n,e,t){return new rn({name:"SphericalGaussianBlur",defines:{SAMPLES:nM,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:qh(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function lm(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qh(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function cm(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function qh(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Wh=class extends Zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ga(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fn(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wn,blending:Zi});r.uniforms.tEquirect.value=t;let o=new ft(s,r),a=t.minFilter;return t.minFilter===Xs&&(t.minFilter=wn),new Jc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}};function lM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===jc||f===Qc)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new Wh(g.height);return x.fromEquirectangularTexture(n,u),e.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let f=u.mapping,g=f===jc||f===Qc,x=f===Ws||f===Ir;if(g||x){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Hh(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Hh(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,f){return f===jc?u.mapping=Ws:f===Qc&&(u.mapping=Ir),u}function l(u){let f=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function cM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Sr("WebGLRenderer: "+i+" extension not supported."),s}}}function hM(n,e,t,i){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)e.update(u[f],n.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,g=d.attributes.position,x=0;if(g===void 0)return;if(f!==null){let v=f.array;x=f.version;for(let T=0,y=v.length;T<y;T+=3){let S=v[T+0],M=v[T+1],w=v[T+2];u.push(S,M,M,w,w,S)}}else{let v=g.array;x=g.version;for(let T=0,y=v.length/3-1;T<y;T+=3){let S=T+0,M=T+1,w=T+2;u.push(S,M,M,w,w,S)}}let p=new(g.count>=65535?Ba:Oa)(u,1);p.version=x;let m=r.get(d);m&&e.remove(m),r.set(d,p)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function uM(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*o),t.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*o,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:st("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function dM(n,e,t){let i=new WeakMap,s=new Kt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let A=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let y=a.attributes.position.count*T,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*S*4*d),w=new Fa(M,y,S,d);w.type=vi,w.needsUpdate=!0;let _=T*4;for(let R=0;R<d;R++){let L=p[R],k=m[R],X=v[R],U=y*S*4*R;for(let H=0;H<L.count;H++){let Z=H*_;f===!0&&(s.fromBufferAttribute(L,H),M[U+Z+0]=s.x,M[U+Z+1]=s.y,M[U+Z+2]=s.z,M[U+Z+3]=0),g===!0&&(s.fromBufferAttribute(k,H),M[U+Z+4]=s.x,M[U+Z+5]=s.y,M[U+Z+6]=s.z,M[U+Z+7]=0),x===!0&&(s.fromBufferAttribute(X,H),M[U+Z+8]=s.x,M[U+Z+9]=s.y,M[U+Z+10]=s.z,M[U+Z+11]=X.itemSize===4?s.w:1)}}u={count:d,texture:w,size:new Ce(y,S)},i.set(a,u),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function pM(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var mM={[yf]:"LINEAR_TONE_MAPPING",[vf]:"REINHARD_TONE_MAPPING",[Mf]:"CINEON_TONE_MAPPING",[bf]:"ACES_FILMIC_TONE_MAPPING",[wf]:"AGX_TONE_MAPPING",[Tf]:"NEUTRAL_TONE_MAPPING",[Sf]:"CUSTOM_TONE_MAPPING"};function gM(n,e,t,i,s,r){let o=new Zn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new bt;c.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new et([0,2,0,0,2,0],2));let h=new Fc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ft(c,h),u=new Hs(-1,1,1,-1,0,1),f=null,g=null,x=!1,p,m=null,v=[],T=!1;this.setSize=function(y,S){o.setSize(y,S),a!==null&&a.setSize(y,S),l!==null&&l.setSize(y,S);for(let M=0;M<v.length;M++){let w=v[M];w.setSize&&w.setSize(y,S)}},this.setEffects=function(y){v=y,T=v.length>0&&v[0].isRenderPass===!0;let S=o.width,M=o.height;v.length>0&&a===null&&(a=new Zn(S,M,{type:Di,depthBuffer:!1,stencilBuffer:!1}),l=new Zn(S,M,{type:Di,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<v.length;w++){let _=v[w];_.setSize&&_.setSize(S,M)}},this.begin=function(y,S){if(x||y.toneMapping===Pi&&v.length===0)return!1;if(m=S,S!==null){let M=S.width,w=S.height;(o.width!==M||o.height!==w)&&this.setSize(M,w)}return T===!1&&y.setRenderTarget(o),p=y.toneMapping,y.toneMapping=Pi,!0},this.hasRenderPass=function(){return T},this.end=function(y,S){y.toneMapping=p,x=!0;let M=o,w=a;for(let _=0;_<v.length;_++){let A=v[_];A.enabled!==!1&&(A.render(y,w,M,S),A.needsSwap!==!1&&(M=w,w=w===a?l:a))}if(f!==y.outputColorSpace||g!==y.toneMapping){f=y.outputColorSpace,g=y.toneMapping,h.defines={},gt.getTransfer(f)===Et&&(h.defines.SRGB_TRANSFER="");let _=mM[g];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,y.setRenderTarget(m),y.render(d,u),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Rm=new Hn,Yf=new Bs(1,1),Im=new Fa,Pm=new Cc,Lm=new Ga,hm=[],um=[],fm=new Float32Array(16),dm=new Float32Array(9),pm=new Float32Array(4);function Vo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=hm[s];if(r===void 0&&(r=new Float32Array(s),hm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Yh(n,e){let t=um[e];t===void 0&&(t=new Int32Array(e),um[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function xM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function _M(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2fv(this.addr,e),mn(t,e)}}function yM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;n.uniform3fv(this.addr,e),mn(t,e)}}function vM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4fv(this.addr,e),mn(t,e)}}function MM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;pm.set(i),n.uniformMatrix2fv(this.addr,!1,pm),mn(t,i)}}function bM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;dm.set(i),n.uniformMatrix3fv(this.addr,!1,dm),mn(t,i)}}function SM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;fm.set(i),n.uniformMatrix4fv(this.addr,!1,fm),mn(t,i)}}function wM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function TM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2iv(this.addr,e),mn(t,e)}}function AM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3iv(this.addr,e),mn(t,e)}}function EM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4iv(this.addr,e),mn(t,e)}}function CM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function RM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2uiv(this.addr,e),mn(t,e)}}function IM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3uiv(this.addr,e),mn(t,e)}}function PM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4uiv(this.addr,e),mn(t,e)}}function LM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Yf.compareFunction=t.isReversedDepthBuffer()?zh:Bh,r=Yf):r=Rm,t.setTexture2D(e||r,s)}function DM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Pm,s)}function UM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Lm,s)}function NM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Im,s)}function FM(n){switch(n){case 5126:return xM;case 35664:return _M;case 35665:return yM;case 35666:return vM;case 35674:return MM;case 35675:return bM;case 35676:return SM;case 5124:case 35670:return wM;case 35667:case 35671:return TM;case 35668:case 35672:return AM;case 35669:case 35673:return EM;case 5125:return CM;case 36294:return RM;case 36295:return IM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return LM;case 35679:case 36299:case 36307:return DM;case 35680:case 36300:case 36308:case 36293:return UM;case 36289:case 36303:case 36311:case 36292:return NM}}function kM(n,e){n.uniform1fv(this.addr,e)}function OM(n,e){let t=Vo(e,this.size,2);n.uniform2fv(this.addr,t)}function BM(n,e){let t=Vo(e,this.size,3);n.uniform3fv(this.addr,t)}function zM(n,e){let t=Vo(e,this.size,4);n.uniform4fv(this.addr,t)}function VM(n,e){let t=Vo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function GM(n,e){let t=Vo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function HM(n,e){let t=Vo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function WM(n,e){n.uniform1iv(this.addr,e)}function XM(n,e){n.uniform2iv(this.addr,e)}function qM(n,e){n.uniform3iv(this.addr,e)}function YM(n,e){n.uniform4iv(this.addr,e)}function ZM(n,e){n.uniform1uiv(this.addr,e)}function $M(n,e){n.uniform2uiv(this.addr,e)}function JM(n,e){n.uniform3uiv(this.addr,e)}function KM(n,e){n.uniform4uiv(this.addr,e)}function jM(n,e,t){let i=this.cache,s=e.length,r=Yh(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Yf:o=Rm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function QM(n,e,t){let i=this.cache,s=e.length,r=Yh(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Pm,r[o])}function eb(n,e,t){let i=this.cache,s=e.length,r=Yh(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Lm,r[o])}function tb(n,e,t){let i=this.cache,s=e.length,r=Yh(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Im,r[o])}function nb(n){switch(n){case 5126:return kM;case 35664:return OM;case 35665:return BM;case 35666:return zM;case 35674:return VM;case 35675:return GM;case 35676:return HM;case 5124:case 35670:return WM;case 35667:case 35671:return XM;case 35668:case 35672:return qM;case 35669:case 35673:return YM;case 5125:return ZM;case 36294:return $M;case 36295:return JM;case 36296:return KM;case 35678:case 36198:case 36298:case 36306:case 35682:return jM;case 35679:case 36299:case 36307:return QM;case 35680:case 36300:case 36308:case 36293:return eb;case 36289:case 36303:case 36311:case 36292:return tb}}var Zf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=FM(t.type)}},$f=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nb(t.type)}},Jf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Xf=/(\w+)(\])?(\[|\.)?/g;function mm(n,e){n.seq.push(e),n.map[e.id]=e}function ib(n,e,t){let i=n.name,s=i.length;for(Xf.lastIndex=0;;){let r=Xf.exec(i),o=Xf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){mm(t,c===void 0?new Zf(a,n,e):new $f(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Jf(a),mm(t,d)),t=d}}}var zo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);ib(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function gm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var sb=37297,rb=0;function ob(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var xm=new rt;function ab(n){gt._getMatrix(xm,gt.workingColorSpace,n);let e=`mat3( ${xm.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case Ua:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function _m(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ob(n.getShaderSource(e),a)}else return r}function lb(n,e){let t=ab(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var cb={[yf]:"Linear",[vf]:"Reinhard",[Mf]:"Cineon",[bf]:"ACESFilmic",[wf]:"AgX",[Tf]:"Neutral",[Sf]:"Custom"};function hb(n,e){let t=cb[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gh=new B;function ub(){gt.getLuminanceCoefficients(Gh);let n=Gh.x.toFixed(4),e=Gh.y.toFixed(4),t=Gh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function db(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function pb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function xl(n){return n!==""}function ym(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kf(n){return n.replace(mb,xb)}var gb=new Map;function xb(n,e){let t=ct[e];if(t===void 0){let i=gb.get(e);if(i!==void 0)t=ct[i],nt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Kf(t)}var _b=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mm(n){return n.replace(_b,yb)}function yb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var vb={[Cr]:"SHADOWMAP_TYPE_PCF",[Uo]:"SHADOWMAP_TYPE_VSM"};function Mb(n){return vb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bb={[Ws]:"ENVMAP_TYPE_CUBE",[Ir]:"ENVMAP_TYPE_CUBE",[al]:"ENVMAP_TYPE_CUBE_UV"};function Sb(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":bb[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var wb={[Ir]:"ENVMAP_MODE_REFRACTION"};function Tb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":wb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ab={[_f]:"ENVMAP_BLENDING_MULTIPLY",[Np]:"ENVMAP_BLENDING_MIX",[Fp]:"ENVMAP_BLENDING_ADD"};function Eb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ab[n.combine]||"ENVMAP_BLENDING_NONE"}function Cb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Rb(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Mb(t),c=Sb(t),h=Tb(t),d=Eb(t),u=Cb(t),f=fb(t),g=db(r),x=s.createProgram(),p,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xl).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xl).join(`
`),m.length>0&&(m+=`
`)):(p=[bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),m=[bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?ct.tonemapping_pars_fragment:"",t.toneMapping!==Pi?hb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,lb("linearToOutputTexel",t.outputColorSpace),ub(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xl).join(`
`)),o=Kf(o),o=ym(o,t),o=vm(o,t),a=Kf(a),a=ym(a,t),a=vm(a,t),o=Mm(o),a=Mm(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Df?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=v+p+o,y=v+m+a,S=gm(s,s.VERTEX_SHADER,T),M=gm(s,s.FRAGMENT_SHADER,y);s.attachShader(x,S),s.attachShader(x,M),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(L){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(x)||"",X=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(M)||"",H=k.trim(),Z=X.trim(),z=U.trim(),Q=!0,K=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,M);else{let D=_m(s,S,"vertex"),V=_m(s,M,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+H+`
`+D+`
`+V)}else H!==""?nt("WebGLProgram: Program Info Log:",H):(Z===""||z==="")&&(K=!1);K&&(L.diagnostics={runnable:Q,programLog:H,vertexShader:{log:Z,prefix:p},fragmentShader:{log:z,prefix:m}})}s.deleteShader(S),s.deleteShader(M),_=new zo(s,x),A=pb(s,x)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,sb)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=M,this}var Ib=0,jf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Qf(e),t.set(e,i)),i}},Qf=class{constructor(e){this.id=Ib++,this.code=e,this.usedTimes=0}};function Pb(n){return n===Ys||n===dl||n===pl}function Lb(n,e,t,i,s,r){let o=new Ao,a=new jf,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,A,R,L,k,X){let U=L.fog,H=k.geometry,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Q=e.get(_.envMap||Z,z),K=Q&&Q.mapping===al?Q.image.height:null,D=f[_.type];_.precision!==null&&(u=i.getMaxPrecision(_.precision),u!==_.precision&&nt("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let V=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,W=V!==void 0?V.length:0,oe=0;H.morphAttributes.position!==void 0&&(oe=1),H.morphAttributes.normal!==void 0&&(oe=2),H.morphAttributes.color!==void 0&&(oe=3);let Te,q,te,N;if(D){let zt=Ki[D];Te=zt.vertexShader,q=zt.fragmentShader}else{Te=_.vertexShader,q=_.fragmentShader;let zt=a.getVertexShaderStage(_),Tt=a.getFragmentShaderStage(_);a.update(_,zt,Tt),te=zt.id,N=Tt.id}let G=n.getRenderTarget(),P=n.state.buffers.depth.getReversed(),ce=k.isInstancedMesh===!0,fe=k.isBatchedMesh===!0,Me=!!_.map,Se=!!_.matcap,ae=!!Q,se=!!_.aoMap,le=!!_.lightMap,de=!!_.bumpMap&&_.wireframe===!1,_e=!!_.normalMap,me=!!_.displacementMap,F=!!_.emissiveMap,J=!!_.metalnessMap,re=!!_.roughnessMap,I=_.anisotropy>0,ie=_.clearcoat>0,we=_.dispersion>0,E=_.retroreflectivity>0,b=_.iridescence>0,O=_.sheen>0,Y=_.transmission>0,ee=I&&!!_.anisotropyMap,ye=ie&&!!_.clearcoatMap,ve=ie&&!!_.clearcoatNormalMap,pe=ie&&!!_.clearcoatRoughnessMap,xe=b&&!!_.iridescenceMap,Re=b&&!!_.iridescenceThicknessMap,Xe=O&&!!_.sheenColorMap,Le=O&&!!_.sheenRoughnessMap,Pe=!!_.specularMap,Je=!!_.specularColorMap,tt=!!_.specularIntensityMap,ot=Y&&!!_.transmissionMap,j=Y&&!!_.thicknessMap,De=!!_.gradientMap,be=!!_.alphaMap,Ue=_.alphaTest>0,Ve=!!_.alphaHash,Ae=!!_.extensions,Qe=Pi;_.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Qe=n.toneMapping);let $e={shaderID:D,shaderType:_.type,shaderName:_.name,vertexShader:Te,fragmentShader:q,defines:_.defines,customVertexShaderID:te,customFragmentShaderID:N,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:fe,batchingColor:fe&&k._colorsTexture!==null,instancing:ce,instancingColor:ce&&k.instanceColor!==null,instancingMorph:ce&&k.morphTexture!==null,outputColorSpace:G===null?n.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Me,matcap:Se,envMap:ae,envMapMode:ae&&Q.mapping,envMapCubeUVHeight:K,aoMap:se,lightMap:le,bumpMap:de,normalMap:_e,displacementMap:me,emissiveMap:F,normalMapObjectSpace:_e&&_.normalMapType===Bp,normalMapTangentSpace:_e&&_.normalMapType===Oh,packedNormalMap:_e&&_.normalMapType===Oh&&Pb(_.normalMap.format),metalnessMap:J,roughnessMap:re,anisotropy:I,anisotropyMap:ee,clearcoat:ie,clearcoatMap:ye,clearcoatNormalMap:ve,clearcoatRoughnessMap:pe,dispersion:we,retroreflection:E,iridescence:b,iridescenceMap:xe,iridescenceThicknessMap:Re,sheen:O,sheenColorMap:Xe,sheenRoughnessMap:Le,specularMap:Pe,specularColorMap:Je,specularIntensityMap:tt,transmission:Y,transmissionMap:ot,thicknessMap:j,gradientMap:De,opaque:_.transparent===!1&&_.blending===$i&&_.alphaToCoverage===!1,alphaMap:be,alphaTest:Ue,alphaHash:Ve,combine:_.combine,mapUv:Me&&g(_.map.channel),aoMapUv:se&&g(_.aoMap.channel),lightMapUv:le&&g(_.lightMap.channel),bumpMapUv:de&&g(_.bumpMap.channel),normalMapUv:_e&&g(_.normalMap.channel),displacementMapUv:me&&g(_.displacementMap.channel),emissiveMapUv:F&&g(_.emissiveMap.channel),metalnessMapUv:J&&g(_.metalnessMap.channel),roughnessMapUv:re&&g(_.roughnessMap.channel),anisotropyMapUv:ee&&g(_.anisotropyMap.channel),clearcoatMapUv:ye&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:ve&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Le&&g(_.sheenRoughnessMap.channel),specularMapUv:Pe&&g(_.specularMap.channel),specularColorMapUv:Je&&g(_.specularColorMap.channel),specularIntensityMapUv:tt&&g(_.specularIntensityMap.channel),transmissionMapUv:ot&&g(_.transmissionMap.channel),thicknessMapUv:j&&g(_.thicknessMap.channel),alphaMapUv:be&&g(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(_e||I),vertexNormals:!!H.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!H.attributes.uv&&(Me||be),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||H.attributes.normal===void 0&&_e===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:P,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:oe,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:X.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qe,decodeVideoTexture:Me&&_.map.isVideoTexture===!0&&gt.getTransfer(_.map.colorSpace)===Et,decodeVideoTextureEmissive:F&&_.emissiveMap.isVideoTexture===!0&&gt.getTransfer(_.emissiveMap.colorSpace)===Et,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ut,flipSided:_.side===Wn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ae&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&_.extensions.multiDraw===!0||fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function p(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)A.push(R),A.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(A,_),v(A,_),A.push(n.outputColorSpace)),A.push(_.customProgramCacheKey),A.join()}function m(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapCubeUVHeight),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.morphAttributeCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbes),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function v(_,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function T(_){let A=f[_.type],R;if(A){let L=Ki[A];R=im.clone(L.uniforms)}else R=_.uniforms;return R}function y(_,A){let R=h.get(A);return R!==void 0?++R.usedTimes:(R=new Rb(n,A,_,s),c.push(R),h.set(A,R)),R}function S(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function M(_){a.remove(_)}function w(){a.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:T,acquireProgram:y,releaseProgram:S,releaseShaderCache:M,programs:c,dispose:w}}function Db(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ub(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Sm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,x,p,m){let v=n[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:m},n[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=g,v.materialVariant=o(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=p,v.group=m),e++,v}function l(u,f,g,x,p,m,v){v.reversedDepth===!0&&(p=-p);let T=a(u,f,g,x,p,m);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(u,f,g,x,p,m){let v=a(u,f,g,x,p,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||Ub),i.length>1&&i.sort(f||Sm),s.length>1&&s.sort(f||Sm)}function d(){for(let u=e,f=n.length;u<f;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Nb(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new wm,n.set(i,[o])):s>=r.length?(o=new wm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Fb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Fe};break;case"SpotLight":t={position:new B,direction:new B,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function kb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Ob=0;function Bb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function zb(n){let e=new Fb,t=kb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new Lt,o=new Lt;function a(c){let h=0,d=0,u=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,v=0,T=0,y=0,S=0,M=0,w=0,_=0,A=0,R=0;c.sort(Bb);for(let k=0,X=c.length;k<X;k++){let U=c[k],H=U.color,Z=U.intensity,z=U.distance,Q=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ys?Q=U.shadow.map.texture:Q=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=H.r*Z,d+=H.g*Z,u+=H.b*Z;else if(U.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(U.sh.coefficients[K],Z);R++}else if(U.isSunLight){let K=e.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let D=U.shadow,V=t.get(U);V.shadowIntensity=D.intensity,V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[g]=V,i.sunShadowMap[g]=Q;let W=D.getViewportCount();for(let oe=0;oe<W;oe++)i.sunShadowMatrix[x+oe]=D.getMatrix(oe),i.sunShadowCascade[x+oe]=D._cascadeData[oe];x+=W,g++}i.sun[f]=K,f++}else if(U.isDirectionalLight){let K=e.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let D=U.shadow,V=t.get(U);V.shadowIntensity=D.intensity,V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize=D.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=Q,i.directionalShadowMatrix[p]=U.shadow.matrix,S++}i.directional[p]=K,p++}else if(U.isSpotLight){let K=e.get(U);K.position.setFromMatrixPosition(U.matrixWorld),K.color.copy(H).multiplyScalar(Z),K.distance=z,K.coneCos=Math.cos(U.angle),K.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),K.decay=U.decay,i.spot[v]=K;let D=U.shadow;if(U.map&&(i.spotLightMap[_]=U.map,_++,D.updateMatrices(U),U.castShadow&&A++),i.spotLightMatrix[v]=D.matrix,U.castShadow){let V=t.get(U);V.shadowIntensity=D.intensity,V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize=D.mapSize,i.spotShadow[v]=V,i.spotShadowMap[v]=Q,w++}v++}else if(U.isRectAreaLight){let K=e.get(U);K.color.copy(H).multiplyScalar(Z),K.halfWidth.set(U.width*.5,0,0),K.halfHeight.set(0,U.height*.5,0),i.rectArea[T]=K,T++}else if(U.isPointLight){let K=e.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),K.distance=U.distance,K.decay=U.decay,U.castShadow){let D=U.shadow,V=t.get(U);V.shadowIntensity=D.intensity,V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize=D.mapSize,V.shadowCameraNear=D.camera.near,V.shadowCameraFar=D.camera.far,i.pointShadow[m]=V,i.pointShadowMap[m]=Q,i.pointShadowMatrix[m]=U.shadow.matrix,M++}i.point[m]=K,m++}else if(U.isHemisphereLight){let K=e.get(U);K.skyColor.copy(U.color).multiplyScalar(Z),K.groundColor.copy(U.groundColor).multiplyScalar(Z),i.hemi[y]=K,y++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let L=i.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==T||L.hemiLength!==y||L.numSunShadows!==g||L.numDirectionalShadows!==S||L.numPointShadows!==M||L.numSpotShadows!==w||L.numSpotMaps!==_||L.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=p,i.spot.length=v,i.rectArea.length=T,i.point.length=m,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=w,i.spotShadowMap.length=w,i.spotLightMatrix.length=w+_-A,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,L.sunLength=f,L.directionalLength=p,L.pointLength=m,L.spotLength=v,L.rectAreaLength=T,L.hemiLength=y,L.numSunShadows=g,L.numDirectionalShadows=S,L.numPointShadows=M,L.numSpotShadows=w,L.numSpotMaps=_,L.numLightProbes=R,i.version=Ob++)}function l(c,h){let d=0,u=0,f=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let y=c[v];if(y.isSunLight){let S=i.sun[d];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(y.isSpotLight){let S=i.spot[g];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let S=i.hemi[p];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function Tm(n){let e=new zb(n),t=[],i=[],s=[];function r(u){d.camera=u,t.length=0,i.length=0,s.length=0}function o(u){t.push(u)}function a(u){i.push(u)}function l(u){s.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function Vb(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Tm(n),e.set(s,[a])):r>=o.length?(a=new Tm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Gb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hb=`uniform sampler2D shadow_pass;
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
}`,Wb=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Xb=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Am=new Lt,gl=new B,qf=new B;function qb(n,e,t){let i=new Ro,s=new Ce,r=new Ce,o=new Kt,a=new kc,l=new Oc,c={},h=t.maxTextureSize,d={[Yi]:Wn,[Wn]:Yi,[Ut]:Ut},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:Gb,fragmentShader:Hb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new bt;g.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ft(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cr;let m=this.type;this.render=function(M,w,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===gp&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cr);let A=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Zi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let X=m!==this.type;X&&w.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(H=>H.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,H=M.length;U<H;U++){let Z=M[U],z=Z.shadow;if(z===void 0){nt("WebGLShadowMap:",Z,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();s.multiply(Q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y));let K=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=K,z.map===null||X===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Uo){if(Z.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Zn(s.x,s.y,{format:Ys,type:Di,minFilter:wn,magFilter:wn,generateMipmaps:!1}),z.map.texture.name=Z.name+".shadowMap",z.map.depthTexture=new Bs(s.x,s.y,vi),z.map.depthTexture.name=Z.name+".shadowMapDepth",z.map.depthTexture.format=Hi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Mn,z.map.depthTexture.magFilter=Mn}else Z.isPointLight?(z.map=new Wh(s.x),z.map.depthTexture=new Rc(s.x,Li)):(z.map=new Zn(s.x,s.y),z.map.depthTexture=new Bs(s.x,s.y,Li)),z.map.depthTexture.name=Z.name+".shadowMap",z.map.depthTexture.format=Hi,this.type===Cr?(z.map.depthTexture.compareFunction=K?zh:Bh,z.map.depthTexture.minFilter=wn,z.map.depthTexture.magFilter=wn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Mn,z.map.depthTexture.magFilter=Mn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let D=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();Z.isPointLight!==!0&&z.updateMatrices(Z,_);for(let V=0;V<D;V++){let W=z.getCamera(V);if(Z.isPointLight){let oe=z.camera,Te=z.matrix,q=Z.distance||oe.far;q!==oe.far&&(oe.far=q,oe.updateProjectionMatrix()),gl.setFromMatrixPosition(Z.matrixWorld),oe.position.copy(gl),qf.copy(oe.position),qf.add(Wb[V]),oe.up.copy(Xb[V]),oe.lookAt(qf),oe.updateMatrixWorld(),Te.makeTranslation(-gl.x,-gl.y,-gl.z),Am.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Am,oe.coordinateSystem,oe.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,V),n.clear();else{V===0&&(n.setRenderTarget(z.map),n.clear());let oe=z.getViewport(V);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),k.viewport(o)}i=z.getFrustum(V),y(w,_,W,Z,this.type)}z.isPointLightShadow!==!0&&this.type===Uo&&v(z,_),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(A,R,L)};function v(M,w){let _=e.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Zn(s.x,s.y,{format:Ys,type:Di}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(w,null,_,u,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(w,null,_,f,x,null)}function T(M,w,_,A){let R=null,L=_.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)R=L;else if(R=_.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let k=R.uuid,X=w.uuid,U=c[k];U===void 0&&(U={},c[k]=U);let H=U[X];H===void 0&&(H=R.clone(),U[X]=H,w.addEventListener("dispose",S)),R=H}if(R.visible=w.visible,R.wireframe=w.wireframe,A===Uo?R.side=w.shadowSide!==null?w.shadowSide:w.side:R.side=w.shadowSide!==null?w.shadowSide:d[w.side],R.alphaMap=w.alphaMap,R.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,R.map=w.map,R.clipShadows=w.clipShadows,R.clippingPlanes=w.clippingPlanes,R.clipIntersection=w.clipIntersection,R.displacementMap=w.displacementMap,R.displacementScale=w.displacementScale,R.displacementBias=w.displacementBias,R.wireframeLinewidth=w.wireframeLinewidth,R.linewidth=w.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=n.properties.get(R);k.light=_}return R}function y(M,w,_,A,R){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===Uo)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,M.matrixWorld);let X=e.update(M),U=M.material;if(Array.isArray(U)){let H=X.groups;for(let Z=0,z=H.length;Z<z;Z++){let Q=H[Z],K=U[Q.materialIndex];if(K&&K.visible){let D=T(M,K,A,R);M.onBeforeShadow(n,M,w,_,X,D,Q),n.renderBufferDirect(_,null,X,D,M,Q),M.onAfterShadow(n,M,w,_,X,D,Q)}}}else if(U.visible){let H=T(M,U,A,R);M.onBeforeShadow(n,M,w,_,X,H,null),n.renderBufferDirect(_,null,X,H,M,null),M.onAfterShadow(n,M,w,_,X,H,null)}}let k=M.children;for(let X=0,U=k.length;X<U;X++)y(k[X],w,_,A,R)}function S(M){M.target.removeEventListener("dispose",S);for(let _ in c){let A=c[_],R=M.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function Yb(n,e){function t(){let j=!1,De=new Kt,be=null,Ue=new Kt(0,0,0,0);return{setMask:function(Ve){be!==Ve&&!j&&(n.colorMask(Ve,Ve,Ve,Ve),be=Ve)},setLocked:function(Ve){j=Ve},setClear:function(Ve,Ae,Qe,$e,zt){zt===!0&&(Ve*=$e,Ae*=$e,Qe*=$e),De.set(Ve,Ae,Qe,$e),Ue.equals(De)===!1&&(n.clearColor(Ve,Ae,Qe,$e),Ue.copy(De))},reset:function(){j=!1,be=null,Ue.set(-1,0,0,0)}}}function i(){let j=!1,De=!1,be=null,Ue=null,Ve=null;return{setReversed:function(Ae){if(De!==Ae){let Qe=e.get("EXT_clip_control");Ae?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),De=Ae;let $e=Ve;Ve=null,this.setClear($e)}},getReversed:function(){return De},setTest:function(Ae){Ae?G(n.DEPTH_TEST):P(n.DEPTH_TEST)},setMask:function(Ae){be!==Ae&&!j&&(n.depthMask(Ae),be=Ae)},setFunc:function(Ae){if(De&&(Ae=Kp[Ae]),Ue!==Ae){switch(Ae){case gc:n.depthFunc(n.NEVER);break;case xc:n.depthFunc(n.ALWAYS);break;case _c:n.depthFunc(n.LESS);break;case Mo:n.depthFunc(n.LEQUAL);break;case yc:n.depthFunc(n.EQUAL);break;case vc:n.depthFunc(n.GEQUAL);break;case Mc:n.depthFunc(n.GREATER);break;case bc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ue=Ae}},setLocked:function(Ae){j=Ae},setClear:function(Ae){Ve!==Ae&&(Ve=Ae,De&&(Ae=1-Ae),n.clearDepth(Ae))},reset:function(){j=!1,be=null,Ue=null,Ve=null,De=!1}}}function s(){let j=!1,De=null,be=null,Ue=null,Ve=null,Ae=null,Qe=null,$e=null,zt=null;return{setTest:function(Tt){j||(Tt?G(n.STENCIL_TEST):P(n.STENCIL_TEST))},setMask:function(Tt){De!==Tt&&!j&&(n.stencilMask(Tt),De=Tt)},setFunc:function(Tt,Ti,ki){(be!==Tt||Ue!==Ti||Ve!==ki)&&(n.stencilFunc(Tt,Ti,ki),be=Tt,Ue=Ti,Ve=ki)},setOp:function(Tt,Ti,ki){(Ae!==Tt||Qe!==Ti||$e!==ki)&&(n.stencilOp(Tt,Ti,ki),Ae=Tt,Qe=Ti,$e=ki)},setLocked:function(Tt){j=Tt},setClear:function(Tt){zt!==Tt&&(n.clearStencil(Tt),zt=Tt)},reset:function(){j=!1,De=null,be=null,Ue=null,Ve=null,Ae=null,Qe=null,$e=null,zt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,T=null,y=null,S=null,M=null,w=null,_=new Fe(0,0,0),A=0,R=!1,L=null,k=null,X=null,U=null,H=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(K)[1]),z=Q>=1):K.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),z=Q>=2);let D=null,V={},W=n.getParameter(n.SCISSOR_BOX),oe=n.getParameter(n.VIEWPORT),Te=new Kt().fromArray(W),q=new Kt().fromArray(oe);function te(j,De,be,Ue){let Ve=new Uint8Array(4),Ae=n.createTexture();n.bindTexture(j,Ae),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qe=0;Qe<be;Qe++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(De,0,n.RGBA,1,1,Ue,0,n.RGBA,n.UNSIGNED_BYTE,Ve):n.texImage2D(De+Qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ve);return Ae}let N={};N[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),N[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),N[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(n.DEPTH_TEST),o.setFunc(Mo),de(!1),_e(df),G(n.CULL_FACE),se(Zi);function G(j){h[j]!==!0&&(n.enable(j),h[j]=!0)}function P(j){h[j]!==!1&&(n.disable(j),h[j]=!1)}function ce(j,De){return u[j]!==De?(n.bindFramebuffer(j,De),u[j]=De,j===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=De),j===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=De),!0):!1}function fe(j,De){let be=g,Ue=!1;if(j){be=f.get(De),be===void 0&&(be=[],f.set(De,be));let Ve=j.textures;if(be.length!==Ve.length||be[0]!==n.COLOR_ATTACHMENT0){for(let Ae=0,Qe=Ve.length;Ae<Qe;Ae++)be[Ae]=n.COLOR_ATTACHMENT0+Ae;be.length=Ve.length,Ue=!0}}else be[0]!==n.BACK&&(be[0]=n.BACK,Ue=!0);Ue&&n.drawBuffers(be)}function Me(j){return x!==j?(n.useProgram(j),x=j,!0):!1}let Se={[Rr]:n.FUNC_ADD,[_p]:n.FUNC_SUBTRACT,[yp]:n.FUNC_REVERSE_SUBTRACT};Se[vp]=n.MIN,Se[Mp]=n.MAX;let ae={[bp]:n.ZERO,[Sp]:n.ONE,[wp]:n.SRC_COLOR,[gf]:n.SRC_ALPHA,[Ip]:n.SRC_ALPHA_SATURATE,[Cp]:n.DST_COLOR,[Ap]:n.DST_ALPHA,[Tp]:n.ONE_MINUS_SRC_COLOR,[xf]:n.ONE_MINUS_SRC_ALPHA,[Rp]:n.ONE_MINUS_DST_COLOR,[Ep]:n.ONE_MINUS_DST_ALPHA,[Pp]:n.CONSTANT_COLOR,[Lp]:n.ONE_MINUS_CONSTANT_COLOR,[Dp]:n.CONSTANT_ALPHA,[Up]:n.ONE_MINUS_CONSTANT_ALPHA};function se(j,De,be,Ue,Ve,Ae,Qe,$e,zt,Tt){if(j===Zi){p===!0&&(P(n.BLEND),p=!1);return}if(p===!1&&(G(n.BLEND),p=!0),j!==xp){if(j!==m||Tt!==R){if((v!==Rr||S!==Rr)&&(n.blendEquation(n.FUNC_ADD),v=Rr,S=Rr),Tt)switch(j){case $i:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ui:n.blendFunc(n.ONE,n.ONE);break;case pf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:st("WebGLState: Invalid blending: ",j);break}else switch(j){case $i:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ui:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pf:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mf:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",j);break}T=null,y=null,M=null,w=null,_.set(0,0,0),A=0,m=j,R=Tt}return}Ve=Ve||De,Ae=Ae||be,Qe=Qe||Ue,(De!==v||Ve!==S)&&(n.blendEquationSeparate(Se[De],Se[Ve]),v=De,S=Ve),(be!==T||Ue!==y||Ae!==M||Qe!==w)&&(n.blendFuncSeparate(ae[be],ae[Ue],ae[Ae],ae[Qe]),T=be,y=Ue,M=Ae,w=Qe),($e.equals(_)===!1||zt!==A)&&(n.blendColor($e.r,$e.g,$e.b,zt),_.copy($e),A=zt),m=j,R=!1}function le(j,De){j.side===Ut?P(n.CULL_FACE):G(n.CULL_FACE);let be=j.side===Wn;De&&(be=!be),de(be),j.blending===$i&&j.transparent===!1?se(Zi):se(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);let Ue=j.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),F(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?G(n.SAMPLE_ALPHA_TO_COVERAGE):P(n.SAMPLE_ALPHA_TO_COVERAGE)}function de(j){L!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),L=j)}function _e(j){j!==pp?(G(n.CULL_FACE),j!==k&&(j===df?n.cullFace(n.BACK):j===mp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):P(n.CULL_FACE),k=j}function me(j){j!==X&&(z&&n.lineWidth(j),X=j)}function F(j,De,be){j?(G(n.POLYGON_OFFSET_FILL),(U!==De||H!==be)&&(U=De,H=be,o.getReversed()&&(De=-De),n.polygonOffset(De,be))):P(n.POLYGON_OFFSET_FILL)}function J(j){j?G(n.SCISSOR_TEST):P(n.SCISSOR_TEST)}function re(j){j===void 0&&(j=n.TEXTURE0+Z-1),D!==j&&(n.activeTexture(j),D=j)}function I(j,De,be){be===void 0&&(D===null?be=n.TEXTURE0+Z-1:be=D);let Ue=V[be];Ue===void 0&&(Ue={type:void 0,texture:void 0},V[be]=Ue),(Ue.type!==j||Ue.texture!==De)&&(D!==be&&(n.activeTexture(be),D=be),n.bindTexture(j,De||N[j]),Ue.type=j,Ue.texture=De)}function ie(){let j=V[D];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function we(){try{n.compressedTexImage2D(...arguments)}catch(j){st("WebGLState:",j)}}function E(){try{n.compressedTexImage3D(...arguments)}catch(j){st("WebGLState:",j)}}function b(){try{n.texSubImage2D(...arguments)}catch(j){st("WebGLState:",j)}}function O(){try{n.texSubImage3D(...arguments)}catch(j){st("WebGLState:",j)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(j){st("WebGLState:",j)}}function ee(){try{n.compressedTexSubImage3D(...arguments)}catch(j){st("WebGLState:",j)}}function ye(){try{n.texStorage2D(...arguments)}catch(j){st("WebGLState:",j)}}function ve(){try{n.texStorage3D(...arguments)}catch(j){st("WebGLState:",j)}}function pe(){try{n.texImage2D(...arguments)}catch(j){st("WebGLState:",j)}}function xe(){try{n.texImage3D(...arguments)}catch(j){st("WebGLState:",j)}}function Re(j){return d[j]!==void 0?d[j]:n.getParameter(j)}function Xe(j,De){d[j]!==De&&(n.pixelStorei(j,De),d[j]=De)}function Le(j){Te.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),Te.copy(j))}function Pe(j){q.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),q.copy(j))}function Je(j,De){let be=c.get(De);be===void 0&&(be=new WeakMap,c.set(De,be));let Ue=be.get(j);Ue===void 0&&(Ue=n.getUniformBlockIndex(De,j.name),be.set(j,Ue))}function tt(j,De){let Ue=c.get(De).get(j);l.get(De)!==Ue&&(n.uniformBlockBinding(De,Ue,j.__bindingPointIndex),l.set(De,Ue))}function ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},D=null,V={},u={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,T=null,y=null,S=null,M=null,w=null,_=new Fe(0,0,0),A=0,R=!1,L=null,k=null,X=null,U=null,H=null,Te.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:P,bindFramebuffer:ce,drawBuffers:fe,useProgram:Me,setBlending:se,setMaterial:le,setFlipSided:de,setCullFace:_e,setLineWidth:me,setPolygonOffset:F,setScissorTest:J,activeTexture:re,bindTexture:I,unbindTexture:ie,compressedTexImage2D:we,compressedTexImage3D:E,texImage2D:pe,texImage3D:xe,pixelStorei:Xe,getParameter:Re,updateUBOMapping:Je,uniformBlockBinding:tt,texStorage2D:ye,texStorage3D:ve,texSubImage2D:b,texSubImage3D:O,compressedTexSubImage2D:Y,compressedTexSubImage3D:ee,scissor:Le,viewport:Pe,reset:ot}}function Zb(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,h=new WeakMap,d=new Set,u,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,b){return g?new OffscreenCanvas(E,b):Na("canvas")}function p(E,b,O){let Y=1,ee=we(E);if((ee.width>O||ee.height>O)&&(Y=O/Math.max(ee.width,ee.height)),Y<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ye=Math.floor(Y*ee.width),ve=Math.floor(Y*ee.height);u===void 0&&(u=x(ye,ve));let pe=b?x(ye,ve):u;return pe.width=ye,pe.height=ve,pe.getContext("2d").drawImage(E,0,0,ye,ve),nt("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ye+"x"+ve+")."),pe}else return"data"in E&&nt("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function m(E){return E.generateMipmaps}function v(E){n.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(E,b,O,Y,ee,ye=!1){if(E!==null){if(n[E]!==void 0)return n[E];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ve;Y&&(ve=e.get("EXT_texture_norm16"),ve||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=b;if(b===n.RED&&(O===n.FLOAT&&(pe=n.R32F),O===n.HALF_FLOAT&&(pe=n.R16F),O===n.UNSIGNED_BYTE&&(pe=n.R8),O===n.UNSIGNED_SHORT&&ve&&(pe=ve.R16_EXT),O===n.SHORT&&ve&&(pe=ve.R16_SNORM_EXT)),b===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(pe=n.R8UI),O===n.UNSIGNED_SHORT&&(pe=n.R16UI),O===n.UNSIGNED_INT&&(pe=n.R32UI),O===n.BYTE&&(pe=n.R8I),O===n.SHORT&&(pe=n.R16I),O===n.INT&&(pe=n.R32I)),b===n.RG&&(O===n.FLOAT&&(pe=n.RG32F),O===n.HALF_FLOAT&&(pe=n.RG16F),O===n.UNSIGNED_BYTE&&(pe=n.RG8),O===n.UNSIGNED_SHORT&&ve&&(pe=ve.RG16_EXT),O===n.SHORT&&ve&&(pe=ve.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(pe=n.RG8UI),O===n.UNSIGNED_SHORT&&(pe=n.RG16UI),O===n.UNSIGNED_INT&&(pe=n.RG32UI),O===n.BYTE&&(pe=n.RG8I),O===n.SHORT&&(pe=n.RG16I),O===n.INT&&(pe=n.RG32I)),b===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(pe=n.RGB8UI),O===n.UNSIGNED_SHORT&&(pe=n.RGB16UI),O===n.UNSIGNED_INT&&(pe=n.RGB32UI),O===n.BYTE&&(pe=n.RGB8I),O===n.SHORT&&(pe=n.RGB16I),O===n.INT&&(pe=n.RGB32I)),b===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(pe=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(pe=n.RGBA16UI),O===n.UNSIGNED_INT&&(pe=n.RGBA32UI),O===n.BYTE&&(pe=n.RGBA8I),O===n.SHORT&&(pe=n.RGBA16I),O===n.INT&&(pe=n.RGBA32I)),b===n.RGB&&(O===n.UNSIGNED_SHORT&&ve&&(pe=ve.RGB16_EXT),O===n.SHORT&&ve&&(pe=ve.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(pe=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(pe=n.R11F_G11F_B10F)),b===n.RGBA){let xe=ye?Ua:gt.getTransfer(ee);O===n.FLOAT&&(pe=n.RGBA32F),O===n.HALF_FLOAT&&(pe=n.RGBA16F),O===n.UNSIGNED_BYTE&&(pe=xe===Et?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&ve&&(pe=ve.RGBA16_EXT),O===n.SHORT&&ve&&(pe=ve.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(pe=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(pe=n.RGB5_A1)}return(pe===n.R16F||pe===n.R32F||pe===n.RG16F||pe===n.RG32F||pe===n.RGBA16F||pe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function S(E,b){let O;return E?b===null||b===Li||b===Fo?O=n.DEPTH24_STENCIL8:b===vi?O=n.DEPTH32F_STENCIL8:b===No&&(O=n.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Li||b===Fo?O=n.DEPTH_COMPONENT24:b===vi?O=n.DEPTH_COMPONENT32F:b===No&&(O=n.DEPTH_COMPONENT16),O}function M(E,b){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Mn&&E.minFilter!==wn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function w(E){let b=E.target;b.removeEventListener("dispose",w),A(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&d.delete(b)}function _(E){let b=E.target;b.removeEventListener("dispose",_),L(b)}function A(E){let b=i.get(E);if(b.__webglInit===void 0)return;let O=E.source,Y=f.get(O);if(Y){let ee=Y[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&R(E),Object.keys(Y).length===0&&f.delete(O)}i.remove(E)}function R(E){let b=i.get(E);n.deleteTexture(b.__webglTexture);let O=E.source,Y=f.get(O);delete Y[b.__cacheKey],o.memory.textures--}function L(E){let b=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let ee=0;ee<b.__webglFramebuffer[Y].length;ee++)n.deleteFramebuffer(b.__webglFramebuffer[Y][ee]);else n.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)n.deleteFramebuffer(b.__webglFramebuffer[Y]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let O=E.textures;for(let Y=0,ee=O.length;Y<ee;Y++){let ye=i.get(O[Y]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),o.memory.textures--),i.remove(O[Y])}i.remove(E)}let k=0;function X(){k=0}function U(){return k}function H(E){k=E}function Z(){let E=k;return E>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,E}function z(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function Q(E,b){let O=i.get(E);if(E.isVideoTexture&&I(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){let Y=E.image;if(Y===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{P(O,E,b);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+b)}function K(E,b){let O=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){P(O,E,b);return}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+b)}function D(E,b){let O=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){P(O,E,b);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+b)}function V(E,b){let O=i.get(E);if(E.isCubeDepthTexture!==!0&&E.version>0&&O.__version!==E.version){ce(O,E,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+b)}let W={[Sc]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[wc]:n.MIRRORED_REPEAT},oe={[Mn]:n.NEAREST,[kp]:n.NEAREST_MIPMAP_NEAREST,[ll]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[eh]:n.LINEAR_MIPMAP_NEAREST,[Xs]:n.LINEAR_MIPMAP_LINEAR},Te={[Vp]:n.NEVER,[qp]:n.ALWAYS,[Gp]:n.LESS,[Bh]:n.LEQUAL,[Hp]:n.EQUAL,[zh]:n.GEQUAL,[Wp]:n.GREATER,[Xp]:n.NOTEQUAL};function q(E,b){if(b.type===vi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===wn||b.magFilter===eh||b.magFilter===ll||b.magFilter===Xs||b.minFilter===wn||b.minFilter===eh||b.minFilter===ll||b.minFilter===Xs)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,W[b.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,W[b.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,W[b.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,oe[b.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,oe[b.minFilter]),b.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Te[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Mn||b.minFilter!==ll&&b.minFilter!==Xs||b.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function te(E,b){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",w));let Y=b.source,ee=f.get(Y);ee===void 0&&(ee={},f.set(Y,ee));let ye=z(b);if(ye!==E.__cacheKey){ee[ye]===void 0&&(ee[ye]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),ee[ye].usedTimes++;let ve=ee[E.__cacheKey];ve!==void 0&&(ee[E.__cacheKey].usedTimes--,ve.usedTimes===0&&R(b)),E.__cacheKey=ye,E.__webglTexture=ee[ye].texture}return O}function N(E,b,O){return Math.floor(Math.floor(E/O)/b)}function G(E,b,O,Y){let ye=E.updateRanges;if(ye.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,O,Y,b.data);else{ye.sort((Xe,Le)=>Xe.start-Le.start);let ve=0;for(let Xe=1;Xe<ye.length;Xe++){let Le=ye[ve],Pe=ye[Xe],Je=Le.start+Le.count,tt=N(Pe.start,b.width,4),ot=N(Le.start,b.width,4);Pe.start<=Je+1&&tt===ot&&N(Pe.start+Pe.count-1,b.width,4)===tt?Le.count=Math.max(Le.count,Pe.start+Pe.count-Le.start):(++ve,ye[ve]=Pe)}ye.length=ve+1;let pe=t.getParameter(n.UNPACK_ROW_LENGTH),xe=t.getParameter(n.UNPACK_SKIP_PIXELS),Re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Xe=0,Le=ye.length;Xe<Le;Xe++){let Pe=ye[Xe],Je=Math.floor(Pe.start/4),tt=Math.ceil(Pe.count/4),ot=Je%b.width,j=Math.floor(Je/b.width),De=tt,be=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ot),t.pixelStorei(n.UNPACK_SKIP_ROWS,j),t.texSubImage2D(n.TEXTURE_2D,0,ot,j,De,be,O,Y,b.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,pe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function P(E,b,O){let Y=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=n.TEXTURE_3D);let ee=te(E,b),ye=b.source;t.bindTexture(Y,E.__webglTexture,n.TEXTURE0+O);let ve=i.get(ye);if(ye.version!==ve.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let be=gt.getPrimaries(gt.workingColorSpace),Ue=b.colorSpace===gs?null:gt.getPrimaries(b.colorSpace),Ve=b.colorSpace===gs||be===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let xe=p(b.image,!1,s.maxTextureSize);xe=ie(b,xe);let Re=r.convert(b.format,b.colorSpace),Xe=r.convert(b.type),Le=y(b.internalFormat,Re,Xe,b.normalized,b.colorSpace,b.isVideoTexture);q(Y,b);let Pe,Je=b.mipmaps,tt=b.isVideoTexture!==!0,ot=ve.__version===void 0||ee===!0,j=ye.dataReady,De=M(b,xe);if(b.isDepthTexture)Le=S(b.format===qs,b.type),ot&&(tt?t.texStorage2D(n.TEXTURE_2D,1,Le,xe.width,xe.height):t.texImage2D(n.TEXTURE_2D,0,Le,xe.width,xe.height,0,Re,Xe,null));else if(b.isDataTexture)if(Je.length>0){tt&&ot&&t.texStorage2D(n.TEXTURE_2D,De,Le,Je[0].width,Je[0].height);for(let be=0,Ue=Je.length;be<Ue;be++)Pe=Je[be],tt?j&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,Pe.width,Pe.height,Re,Xe,Pe.data):t.texImage2D(n.TEXTURE_2D,be,Le,Pe.width,Pe.height,0,Re,Xe,Pe.data);b.generateMipmaps=!1}else tt?(ot&&t.texStorage2D(n.TEXTURE_2D,De,Le,xe.width,xe.height),j&&G(b,xe,Re,Xe)):t.texImage2D(n.TEXTURE_2D,0,Le,xe.width,xe.height,0,Re,Xe,xe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){tt&&ot&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,Le,Je[0].width,Je[0].height,xe.depth);for(let be=0,Ue=Je.length;be<Ue;be++)if(Pe=Je[be],b.format!==Mi)if(Re!==null)if(tt){if(j)if(b.layerUpdates.size>0){let Ve=zf(Pe.width,Pe.height,b.format,b.type);for(let Ae of b.layerUpdates){let Qe=Pe.data.subarray(Ae*Ve/Pe.data.BYTES_PER_ELEMENT,(Ae+1)*Ve/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,Ae,Pe.width,Pe.height,1,Re,Qe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,Pe.width,Pe.height,xe.depth,Re,Pe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,be,Le,Pe.width,Pe.height,xe.depth,0,Pe.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?j&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,Pe.width,Pe.height,xe.depth,Re,Xe,Pe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,be,Le,Pe.width,Pe.height,xe.depth,0,Re,Xe,Pe.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{tt&&ot&&t.texStorage2D(n.TEXTURE_2D,De,Le,Je[0].width,Je[0].height);for(let be=0,Ue=Je.length;be<Ue;be++)Pe=Je[be],b.format!==Mi?Re!==null?tt?j&&t.compressedTexSubImage2D(n.TEXTURE_2D,be,0,0,Pe.width,Pe.height,Re,Pe.data):t.compressedTexImage2D(n.TEXTURE_2D,be,Le,Pe.width,Pe.height,0,Pe.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?j&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,Pe.width,Pe.height,Re,Xe,Pe.data):t.texImage2D(n.TEXTURE_2D,be,Le,Pe.width,Pe.height,0,Re,Xe,Pe.data)}else if(b.isDataArrayTexture)if(tt){if(ot&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,Le,xe.width,xe.height,xe.depth),j)if(b.layerUpdates.size>0){let be=zf(xe.width,xe.height,b.format,b.type);for(let Ue of b.layerUpdates){let Ve=xe.data.subarray(Ue*be/xe.data.BYTES_PER_ELEMENT,(Ue+1)*be/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ue,xe.width,xe.height,1,Re,Xe,Ve)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Re,Xe,xe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,xe.width,xe.height,xe.depth,0,Re,Xe,xe.data);else if(b.isData3DTexture)tt?(ot&&t.texStorage3D(n.TEXTURE_3D,De,Le,xe.width,xe.height,xe.depth),j&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Re,Xe,xe.data)):t.texImage3D(n.TEXTURE_3D,0,Le,xe.width,xe.height,xe.depth,0,Re,Xe,xe.data);else if(b.isFramebufferTexture){if(ot)if(tt)t.texStorage2D(n.TEXTURE_2D,De,Le,xe.width,xe.height);else{let be=xe.width,Ue=xe.height;for(let Ve=0;Ve<De;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,Le,be,Ue,0,Re,Xe,null),be>>=1,Ue>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let be=n.canvas;if(be.hasAttribute("layoutsubtree")||be.setAttribute("layoutsubtree","true"),xe.parentNode!==be){be.appendChild(xe),d.add(b),be.onpaint=Ue=>{let Ve=Ue.changedElements;for(let Ae of d)Ve.includes(Ae.image)&&(Ae.needsUpdate=!0)},be.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,xe);else{let Ve=n.RGBA,Ae=n.RGBA,Qe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ve,Ae,Qe,xe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Je.length>0){if(tt&&ot){let be=we(Je[0]);t.texStorage2D(n.TEXTURE_2D,De,Le,be.width,be.height)}for(let be=0,Ue=Je.length;be<Ue;be++)Pe=Je[be],tt?j&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,Re,Xe,Pe):t.texImage2D(n.TEXTURE_2D,be,Le,Re,Xe,Pe);b.generateMipmaps=!1}else if(tt){if(ot){let be=we(xe);t.texStorage2D(n.TEXTURE_2D,De,Le,be.width,be.height)}j&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,Xe,xe)}else t.texImage2D(n.TEXTURE_2D,0,Le,Re,Xe,xe);m(b)&&v(Y),ve.__version=ye.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ce(E,b,O){if(b.image.length!==6)return;let Y=te(E,b),ee=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+O);let ye=i.get(ee);if(ee.version!==ye.__version||Y===!0){t.activeTexture(n.TEXTURE0+O);let ve=gt.getPrimaries(gt.workingColorSpace),pe=b.colorSpace===gs?null:gt.getPrimaries(b.colorSpace),xe=b.colorSpace===gs||ve===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Re=b.isCompressedTexture||b.image[0].isCompressedTexture,Xe=b.image[0]&&b.image[0].isDataTexture,Le=[];for(let Ae=0;Ae<6;Ae++)!Re&&!Xe?Le[Ae]=p(b.image[Ae],!0,s.maxCubemapSize):Le[Ae]=Xe?b.image[Ae].image:b.image[Ae],Le[Ae]=ie(b,Le[Ae]);let Pe=Le[0],Je=r.convert(b.format,b.colorSpace),tt=r.convert(b.type),ot=y(b.internalFormat,Je,tt,b.normalized,b.colorSpace),j=b.isVideoTexture!==!0,De=ye.__version===void 0||Y===!0,be=ee.dataReady,Ue=M(b,Pe);q(n.TEXTURE_CUBE_MAP,b);let Ve;if(Re){j&&De&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,ot,Pe.width,Pe.height);for(let Ae=0;Ae<6;Ae++){Ve=Le[Ae].mipmaps;for(let Qe=0;Qe<Ve.length;Qe++){let $e=Ve[Qe];b.format!==Mi?Je!==null?j?be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe,0,0,$e.width,$e.height,Je,$e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe,ot,$e.width,$e.height,0,$e.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe,0,0,$e.width,$e.height,Je,tt,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe,ot,$e.width,$e.height,0,Je,tt,$e.data)}}}else{if(Ve=b.mipmaps,j&&De){Ve.length>0&&Ue++;let Ae=we(Le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,ot,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Xe){j?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Le[Ae].width,Le[Ae].height,Je,tt,Le[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ot,Le[Ae].width,Le[Ae].height,0,Je,tt,Le[Ae].data);for(let Qe=0;Qe<Ve.length;Qe++){let zt=Ve[Qe].image[Ae].image;j?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe+1,0,0,zt.width,zt.height,Je,tt,zt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe+1,ot,zt.width,zt.height,0,Je,tt,zt.data)}}else{j?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Je,tt,Le[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ot,Je,tt,Le[Ae]);for(let Qe=0;Qe<Ve.length;Qe++){let $e=Ve[Qe];j?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe+1,0,0,Je,tt,$e.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe+1,ot,Je,tt,$e.image[Ae])}}}m(b)&&v(n.TEXTURE_CUBE_MAP),ye.__version=ee.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function fe(E,b,O,Y,ee,ye){let ve=r.convert(O.format,O.colorSpace),pe=r.convert(O.type),xe=y(O.internalFormat,ve,pe,O.normalized,O.colorSpace),Re=i.get(b),Xe=i.get(O);if(Xe.__renderTarget=b,!Re.__hasExternalTextures){let Le=Math.max(1,b.width>>ye),Pe=Math.max(1,b.height>>ye);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,ye,xe,Le,Pe,b.depth,0,ve,pe,null):t.texImage2D(ee,ye,xe,Le,Pe,0,ve,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),re(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,ee,Xe.__webglTexture,0,J(b)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,ee,Xe.__webglTexture,ye),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(E,b,O){if(n.bindRenderbuffer(n.RENDERBUFFER,E),b.depthBuffer){let Y=b.depthTexture,ee=Y&&Y.isDepthTexture?Y.type:null,ye=S(b.stencilBuffer,ee),ve=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;re(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,J(b),ye,b.width,b.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,J(b),ye,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ye,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,E)}else{let Y=b.textures;for(let ee=0;ee<Y.length;ee++){let ye=Y[ee],ve=r.convert(ye.format,ye.colorSpace),pe=r.convert(ye.type),xe=y(ye.internalFormat,ve,pe,ye.normalized,ye.colorSpace);re(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,J(b),xe,b.width,b.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,J(b),xe,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,xe,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Se(E,b,O){let Y=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(b.depthTexture);if(ee.__renderTarget=b,(!ee.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,b.depthTexture.addEventListener("dispose",w)),ee.__webglTexture===void 0){ee.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),q(n.TEXTURE_CUBE_MAP,b.depthTexture);let Re=r.convert(b.depthTexture.format),Xe=r.convert(b.depthTexture.type),Le;b.depthTexture.format===Hi?Le=n.DEPTH_COMPONENT24:b.depthTexture.format===qs&&(Le=n.DEPTH24_STENCIL8);for(let Pe=0;Pe<6;Pe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Le,b.width,b.height,0,Re,Xe,null)}}else Q(b.depthTexture,0);let ye=ee.__webglTexture,ve=J(b),pe=Y?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,xe=b.depthTexture.format===qs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Hi)re(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,pe,ye,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,xe,pe,ye,0);else if(b.depthTexture.format===qs)re(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,pe,ye,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,xe,pe,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(E){let b=i.get(E),O=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let Y=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){let ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",ee)};Y.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=Y}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(O)for(let Y=0;Y<6;Y++)Se(b.__webglFramebuffer[Y],E,Y);else{let Y=E.texture.mipmaps;Y&&Y.length>0?Se(b.__webglFramebuffer[0],E,0):Se(b.__webglFramebuffer,E,0)}else if(O){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=n.createRenderbuffer(),Me(b.__webglDepthbuffer[Y],E,!1);else{let ee=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=b.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ye)}}else{let Y=E.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Me(b.__webglDepthbuffer,E,!1);else{let ee=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ye)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(E,b,O){let Y=i.get(E);b!==void 0&&fe(Y.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&ae(E)}function le(E){let b=E.texture,O=i.get(E),Y=i.get(b);E.addEventListener("dispose",_);let ee=E.textures,ye=E.isWebGLCubeRenderTarget===!0,ve=ee.length>1;if(ve||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=b.version,o.memory.textures++),ye){O.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[pe]=[];for(let xe=0;xe<b.mipmaps.length;xe++)O.__webglFramebuffer[pe][xe]=n.createFramebuffer()}else O.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let pe=0;pe<b.mipmaps.length;pe++)O.__webglFramebuffer[pe]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(ve)for(let pe=0,xe=ee.length;pe<xe;pe++){let Re=i.get(ee[pe]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&re(E)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let pe=0;pe<ee.length;pe++){let xe=ee[pe];O.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[pe]);let Re=r.convert(xe.format,xe.colorSpace),Xe=r.convert(xe.type),Le=y(xe.internalFormat,Re,Xe,xe.normalized,xe.colorSpace,E.isXRRenderTarget===!0),Pe=J(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Le,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,O.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Me(O.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ye){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),q(n.TEXTURE_CUBE_MAP,b);for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0)for(let xe=0;xe<b.mipmaps.length;xe++)fe(O.__webglFramebuffer[pe][xe],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe);else fe(O.__webglFramebuffer[pe],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(b)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let pe=0,xe=ee.length;pe<xe;pe++){let Re=ee[pe],Xe=i.get(Re),Le=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Le=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Le,Xe.__webglTexture),q(Le,Re),fe(O.__webglFramebuffer,E,Re,n.COLOR_ATTACHMENT0+pe,Le,0),m(Re)&&v(Le)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(pe=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,Y.__webglTexture),q(pe,b),b.mipmaps&&b.mipmaps.length>0)for(let xe=0;xe<b.mipmaps.length;xe++)fe(O.__webglFramebuffer[xe],E,b,n.COLOR_ATTACHMENT0,pe,xe);else fe(O.__webglFramebuffer,E,b,n.COLOR_ATTACHMENT0,pe,0);m(b)&&v(pe),t.unbindTexture()}E.depthBuffer&&ae(E)}function de(E){let b=E.textures;for(let O=0,Y=b.length;O<Y;O++){let ee=b[O];if(m(ee)){let ye=T(E),ve=i.get(ee).__webglTexture;t.bindTexture(ye,ve),v(ye),t.unbindTexture()}}}let _e=[],me=[];function F(E){if(E.samples>0){if(re(E)===!1){let b=E.textures,O=E.width,Y=E.height,ee=n.COLOR_BUFFER_BIT,ye=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(E),pe=b.length>1;if(pe)for(let Re=0;Re<b.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let xe=E.texture.mipmaps;xe&&xe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Re=0;Re<b.length;Re++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[Re]);let Xe=i.get(b[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Xe,0)}n.blitFramebuffer(0,0,O,Y,0,0,O,Y,ee,n.NEAREST),l===!0&&(_e.length=0,me.length=0,_e.push(n.COLOR_ATTACHMENT0+Re),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&(_e.push(ye),me.push(ye),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,me)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let Re=0;Re<b.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,ve.__webglColorRenderbuffer[Re]);let Xe=i.get(b[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,Xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let b=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function J(E){return Math.min(s.maxSamples,E.samples)}function re(E){let b=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function I(E){let b=o.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function ie(E,b){let O=E.colorSpace,Y=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==Da&&O!==gs&&(gt.getTransfer(O)===Et?(Y!==Mi||ee!==$n)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",O)),b}function we(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=X,this.getTextureUnits=U,this.setTextureUnits=H,this.setTexture2D=Q,this.setTexture2DArray=K,this.setTexture3D=D,this.setTextureCube=V,this.rebindTextures=se,this.setupRenderTarget=le,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=F,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=re,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function $b(n,e){function t(i,s=gs){let r,o=gt.getTransfer(s);if(i===$n)return n.UNSIGNED_BYTE;if(i===nh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ih)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===If)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ef)return n.BYTE;if(i===Cf)return n.SHORT;if(i===No)return n.UNSIGNED_SHORT;if(i===th)return n.INT;if(i===Li)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===Di)return n.HALF_FLOAT;if(i===Pf)return n.ALPHA;if(i===Lf)return n.RGB;if(i===Mi)return n.RGBA;if(i===Hi)return n.DEPTH_COMPONENT;if(i===qs)return n.DEPTH_STENCIL;if(i===sh)return n.RED;if(i===rh)return n.RED_INTEGER;if(i===Ys)return n.RG;if(i===oh)return n.RG_INTEGER;if(i===ah)return n.RGBA_INTEGER;if(i===cl||i===hl||i===ul||i===fl)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===cl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===cl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ul)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lh||i===ch||i===hh||i===uh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===lh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ch)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===uh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fh||i===dh||i===ph||i===mh||i===gh||i===dl||i===xh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===fh||i===dh)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ph)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===mh)return r.COMPRESSED_R11_EAC;if(i===gh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===dl)return r.COMPRESSED_RG11_EAC;if(i===xh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_h||i===yh||i===vh||i===Mh||i===bh||i===Sh||i===wh||i===Th||i===Ah||i===Eh||i===Ch||i===Rh||i===Ih||i===Ph)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_h)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Th)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ah)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Eh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ch)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ih)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ph)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Lh||i===Dh||i===Uh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Lh)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nh||i===Fh||i===pl||i===kh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Jb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kb=`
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

}`,ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new rn({vertexShader:Jb,fragmentShader:Kb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new sn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},td=class extends Wi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new ed,m={},v=t.getContextAttributes(),T=null,y=null,S=[],M=[],w=new Ce,_=null,A=null,R=new Yn;R.viewport=new Kt;let L=new Yn;L.viewport=new Kt;let k=[R,L],X=new Kc,U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let G=S[N];return G===void 0&&(G=new Eo,S[N]=G),G.getTargetRaySpace()},this.getControllerGrip=function(N){let G=S[N];return G===void 0&&(G=new Eo,S[N]=G),G.getGripSpace()},this.getHand=function(N){let G=S[N];return G===void 0&&(G=new Eo,S[N]=G),G.getHandSpace()};function Z(N){let G=M.indexOf(N.inputSource);if(G===-1)return;let P=S[G];P!==void 0&&(P.update(N.inputSource,N.frame,c||o),P.dispatchEvent({type:N.type,data:N.inputSource}))}function z(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Q);for(let N=0;N<S.length;N++){let G=M[N];G!==null&&(M[N]=null,S[N].disconnect(G))}U=null,H=null,p.reset();for(let N in m)delete m[N];if(e.setRenderTarget(T),f=null,u=null,d=null,s=null,y=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(w.width,w.height,!1),A!==null){let N=A.camera;N.fov=A.fov,N.zoom=A.zoom,N.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,i.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,i.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let P=null,ce=null,fe=null;v.depth&&(fe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,P=v.stencil?qs:Hi,ce=v.stencil?Fo:Li);let Me={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Me),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Zn(u.textureWidth,u.textureHeight,{format:Mi,type:$n,depthTexture:new Bs(u.textureWidth,u.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,P),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let P={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,P),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Zn(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(N){for(let G=0;G<N.removed.length;G++){let P=N.removed[G],ce=M.indexOf(P);ce>=0&&(M[ce]=null,S[ce].disconnect(P))}for(let G=0;G<N.added.length;G++){let P=N.added[G],ce=M.indexOf(P);if(ce===-1){for(let Me=0;Me<S.length;Me++)if(Me>=M.length){M.push(P),ce=Me;break}else if(M[Me]===null){M[Me]=P,ce=Me;break}if(ce===-1)break}let fe=S[ce];fe&&fe.connect(P)}}let K=new B,D=new B;function V(N,G,P){K.setFromMatrixPosition(G.matrixWorld),D.setFromMatrixPosition(P.matrixWorld);let ce=K.distanceTo(D),fe=G.projectionMatrix.elements,Me=P.projectionMatrix.elements,Se=fe[14]/(fe[10]-1),ae=fe[14]/(fe[10]+1),se=(fe[9]+1)/fe[5],le=(fe[9]-1)/fe[5],de=(fe[8]-1)/fe[0],_e=(Me[8]+1)/Me[0],me=Se*de,F=Se*_e,J=ce/(-de+_e),re=J*-de;if(G.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(re),N.translateZ(J),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),fe[10]===-1)N.projectionMatrix.copy(G.projectionMatrix),N.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let I=Se+J,ie=ae+J,we=me-re,E=F+(ce-re),b=se*ae/ie*I,O=le*ae/ie*I;N.projectionMatrix.makePerspective(we,E,b,O,I,ie),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function W(N,G){G===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(G.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let G=N.near,P=N.far;p.texture!==null&&(p.depthNear>0&&(G=p.depthNear),p.depthFar>0&&(P=p.depthFar)),X.near=L.near=R.near=G,X.far=L.far=R.far=P,(U!==X.near||H!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),U=X.near,H=X.far),X.layers.mask=N.layers.mask|6,R.layers.mask=X.layers.mask&-5,L.layers.mask=X.layers.mask&-3;let ce=N.parent,fe=X.cameras;W(X,ce);for(let Me=0;Me<fe.length;Me++)W(fe[Me],ce);fe.length===2?V(X,R,L):X.projectionMatrix.copy(R.projectionMatrix),A===null&&N.isPerspectiveCamera&&(A={camera:N,fov:N.fov,zoom:N.zoom}),oe(N,X,ce)};function oe(N,G,P){P===null?N.matrix.copy(G.matrixWorld):(N.matrix.copy(P.matrixWorld),N.matrix.invert(),N.matrix.multiply(G.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(G.projectionMatrix),N.projectionMatrixInverse.copy(G.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=wo*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(N){l=N,u!==null&&(u.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(X)},this.getCameraTexture=function(N){return m[N]};let Te=null;function q(N,G){if(h=G.getViewerPose(c||o),g=G,h!==null){let P=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ce=!1;P.length!==X.cameras.length&&(X.cameras.length=0,ce=!0);for(let ae=0;ae<P.length;ae++){let se=P[ae],le=null;if(f!==null)le=f.getViewport(se);else{let _e=d.getViewSubImage(u,se);le=_e.viewport,ae===0&&(e.setRenderTargetTextures(y,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(y))}let de=k[ae];de===void 0&&(de=new Yn,de.layers.enable(ae),de.viewport=new Kt,k[ae]=de),de.matrix.fromArray(se.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(se.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(le.x,le.y,le.width,le.height),ae===0&&(X.matrix.copy(de.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),ce===!0&&X.cameras.push(de)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let ae=d.getDepthInformation(P[0]);ae&&ae.isValid&&ae.texture&&p.init(ae,s.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let ae=0;ae<P.length;ae++){let se=P[ae].camera;if(se){let le=m[se];le||(le=new Ha,m[se]=le);let de=d.getCameraImage(se);le.sourceTexture=de}}}}for(let P=0;P<S.length;P++){let ce=M[P],fe=S[P];ce!==null&&fe!==void 0&&fe.update(ce,G,c||o)}Te&&Te(N,G),G.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:G}),g=null}let te=new Em;te.setAnimationLoop(q),this.setAnimationLoop=function(N){Te=N},this.dispose=function(){}}},jb=new Lt,Dm=new rt;Dm.set(-1,0,0,0,1,0,0,0,1);function Qb(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,kf(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,T,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,v,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Wn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Wn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),T=v.envMap,y=v.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(jb.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Dm),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=T*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function e2(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){let M=S.program;i.uniformBlockBinding(y,M)}function c(y,S){let M=s[y.id];M===void 0&&(p(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",v));let w=S.program;i.updateUBOMapping(y,w);let _=e.render.frame;r[y.id]!==_&&(u(y),r[y.id]=_)}function h(y){let S=d();y.__bindingPointIndex=S;let M=n.createBuffer(),w=y.__size,_=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,w,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,M),M}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return st("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let S=s[y.id],M=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let _=0,A=M.length;_<A;_++){let R=M[_];if(Array.isArray(R))for(let L=0,k=R.length;L<k;L++)f(R[L],_,L,w);else f(R,_,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,S,M,w){if(x(y,S,M,w)===!0){let _=y.__offset,A=y.value;if(Array.isArray(A)){let R=0;for(let L=0;L<A.length;L++){let k=A[L],X=m(k);g(k,y.__data,R),typeof k!="number"&&typeof k!="boolean"&&!k.isMatrix3&&!ArrayBuffer.isView(k)&&(R+=X.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(A,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,y.__data)}}function g(y,S,M){typeof y=="number"||typeof y=="boolean"?S[0]=y:y.isMatrix3?(S[0]=y.elements[0],S[1]=y.elements[1],S[2]=y.elements[2],S[3]=0,S[4]=y.elements[3],S[5]=y.elements[4],S[6]=y.elements[5],S[7]=0,S[8]=y.elements[6],S[9]=y.elements[7],S[10]=y.elements[8],S[11]=0):ArrayBuffer.isView(y)?S.set(new y.constructor(y.buffer,y.byteOffset,S.length)):y.toArray(S,M)}function x(y,S,M,w){let _=y.value,A=S+"_"+M;if(w[A]===void 0)return typeof _=="number"||typeof _=="boolean"?w[A]=_:ArrayBuffer.isView(_)?w[A]=_.slice():w[A]=_.clone(),!0;{let R=w[A];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return w[A]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function p(y){let S=y.uniforms,M=0,w=16;for(let A=0,R=S.length;A<R;A++){let L=Array.isArray(S[A])?S[A]:[S[A]];for(let k=0,X=L.length;k<X;k++){let U=L[k],H=Array.isArray(U.value)?U.value:[U.value];for(let Z=0,z=H.length;Z<z;Z++){let Q=H[Z],K=m(Q),D=M%w,V=D%K.boundary,W=D+V;M+=V,W!==0&&w-W<K.storage&&(M+=w-W),U.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=K.storage}}}let _=M%w;return _>0&&(M+=w-_),y.__size=M,y.__cache={},this}function m(y){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",y),S}function v(y){let S=y.target;S.removeEventListener("dispose",v);let M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function T(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:T}}var t2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function n2(){return Ji===null&&(Ji=new Va(t2,16,16,Ys,Di),Ji.name="DFG_LUT",Ji.minFilter=wn,Ji.magFilter=wn,Ji.wrapS=Vi,Ji.wrapT=Vi,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var Xh=class{constructor(e={}){let{canvas:t=Zp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=$n}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let x=f,p=new Set([ah,oh,rh]),m=new Set([$n,Li,No,Fo,nh,ih]),v=new Uint32Array(4),T=new Int32Array(4),y=new B,S=null,M=null,w=[],_=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,k=null,X=null,U=null,H=null;this._outputColorSpace=Sn;let Z=0,z=0,Q=null,K=-1,D=null,V=new Kt,W=new Kt,oe=null,Te=new Fe(0),q=0,te=t.width,N=t.height,G=1,P=null,ce=null,fe=new Kt(0,0,te,N),Me=new Kt(0,0,te,N),Se=!1,ae=new Ro,se=!1,le=!1,de=new Lt,_e=new B,me=new Kt,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function re(){return Q===null?G:1}let I=i;function ie(C,$){return t.getContext(C,$)}let we,E,b,O,Y,ee,ye,ve,pe,xe,Re,Xe,Le,Pe,Je,tt,ot,j,De,be,Ue,Ve,Ae;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",zt,!1),t.addEventListener("webglcontextrestored",Tt,!1),t.addEventListener("webglcontextcreationerror",Ti,!1),I===null){let $="webgl2";if(I=ie($,C),I===null)throw ie($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(C){throw t.removeEventListener("webglcontextlost",zt,!1),t.removeEventListener("webglcontextrestored",Tt,!1),t.removeEventListener("webglcontextcreationerror",Ti,!1),st("WebGLRenderer: "+C.message),C}function Qe(){we=new cM(I),we.init(),Ue=new $b(I,we),E=new Qv(I,we,e,Ue),b=new Yb(I,we),E.reversedDepthBuffer&&u&&b.buffers.depth.setReversed(!0),X=I.createFramebuffer(),U=I.createFramebuffer(),H=I.createFramebuffer(),O=new fM(I),Y=new Db,ee=new Zb(I,we,b,Y,E,Ue,O),ye=new lM(R),ve=new p_(I),Ve=new Kv(I,ve),pe=new hM(I,ve,O,Ve),xe=new pM(I,pe,ve,Ve,O),j=new dM(I,E,ee),Je=new eM(Y),Re=new Lb(R,ye,we,E,Ve,Je),Xe=new Qb(R,Y),Le=new Nb,Pe=new Vb(we),ot=new Jv(R,ye,b,xe,g,l),tt=new qb(R,xe,E),Ae=new e2(I,O,E,b),De=new jv(I,we,O),be=new uM(I,we,O),O.programs=Re.programs,R.capabilities=E,R.extensions=we,R.properties=Y,R.renderLists=Le,R.shadowMap=tt,R.state=b,R.info=O}x!==$n&&(A=new gM(x,t.width,t.height,a,s,r));let $e=new td(R,I);this.xr=$e,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let C=we.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=we.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(C){C!==void 0&&(G=C,this.setSize(te,N,!1))},this.getSize=function(C){return C.set(te,N)},this.setSize=function(C,$,ge=!0){if($e.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}te=C,N=$,t.width=Math.floor(C*G),t.height=Math.floor($*G),ge===!0&&(t.style.width=C+"px",t.style.height=$+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,$)},this.getDrawingBufferSize=function(C){return C.set(te*G,N*G).floor()},this.setDrawingBufferSize=function(C,$,ge){te=C,N=$,G=ge,t.width=Math.floor(C*ge),t.height=Math.floor($*ge),this.setViewport(0,0,C,$)},this.setEffects=function(C){if(x===$n){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let $=0;$<C.length;$++)if(C[$].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(V)},this.getViewport=function(C){return C.copy(fe)},this.setViewport=function(C,$,ge,he){C.isVector4?fe.set(C.x,C.y,C.z,C.w):fe.set(C,$,ge,he),b.viewport(V.copy(fe).multiplyScalar(G).round())},this.getScissor=function(C){return C.copy(Me)},this.setScissor=function(C,$,ge,he){C.isVector4?Me.set(C.x,C.y,C.z,C.w):Me.set(C,$,ge,he),b.scissor(W.copy(Me).multiplyScalar(G).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(C){b.setScissorTest(Se=C)},this.setOpaqueSort=function(C){P=C},this.setTransparentSort=function(C){ce=C},this.getClearColor=function(C){return C.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(C=!0,$=!0,ge=!0){let he=0;if(C){let ue=!1;if(Q!==null){let Be=Q.texture.format;ue=p.has(Be)}if(ue){let Be=Q.texture.type,He=m.has(Be),Oe=ot.getClearColor(),qe=ot.getClearAlpha(),Ke=Oe.r,at=Oe.g,mt=Oe.b;He?(v[0]=Ke,v[1]=at,v[2]=mt,v[3]=qe,I.clearBufferuiv(I.COLOR,0,v)):(T[0]=Ke,T[1]=at,T[2]=mt,T[3]=qe,I.clearBufferiv(I.COLOR,0,T))}else he|=I.COLOR_BUFFER_BIT}$&&(he|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ge&&(he|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),he!==0&&I.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),k=C},this.dispose=function(){t.removeEventListener("webglcontextlost",zt,!1),t.removeEventListener("webglcontextrestored",Tt,!1),t.removeEventListener("webglcontextcreationerror",Ti,!1),ot.dispose(),Le.dispose(),Pe.dispose(),Y.dispose(),ye.dispose(),xe.dispose(),Ve.dispose(),Ae.dispose(),Re.dispose(),$e.dispose(),$e.removeEventListener("sessionstart",Pd),$e.removeEventListener("sessionend",Ld),lr.stop()};function zt(C){C.preventDefault(),Uf("WebGLRenderer: Context Lost."),L=!0}function Tt(){Uf("WebGLRenderer: Context Restored."),L=!1;let C=O.autoReset,$=tt.enabled,ge=tt.autoUpdate,he=tt.needsUpdate,ue=tt.type;Qe(),O.autoReset=C,tt.enabled=$,tt.autoUpdate=ge,tt.needsUpdate=he,tt.type=ue}function Ti(C){st("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ki(C){let $=C.target;$.removeEventListener("dispose",ki),Jg($)}function Jg(C){Kg(C),Y.remove(C)}function Kg(C){let $=Y.get(C).programs;$!==void 0&&($.forEach(function(ge){Re.releaseProgram(ge)}),C.isShaderMaterial&&Re.releaseShaderCache(C))}this.renderBufferDirect=function(C,$,ge,he,ue,Be){$===null&&($=F);let He=ue.isMesh&&ue.matrixWorld.determinantAffine()<0,Oe=e1(C,$,ge,he,ue);b.setMaterial(he,He);let qe=ge.index,Ke=1;if(he.wireframe===!0){if(qe=pe.getWireframeAttribute(ge),qe===void 0)return;Ke=2}let at=ge.drawRange,mt=ge.attributes.position,Ye=at.start*Ke,At=(at.start+at.count)*Ke;Be!==null&&(Ye=Math.max(Ye,Be.start*Ke),At=Math.min(At,(Be.start+Be.count)*Ke)),qe!==null?(Ye=Math.max(Ye,0),At=Math.min(At,qe.count)):mt!=null&&(Ye=Math.max(Ye,0),At=Math.min(At,mt.count));let cn=At-Ye;if(cn<0||cn===1/0)return;Ve.setup(ue,he,Oe,ge,qe);let Xt,kt=De;if(qe!==null&&(Xt=ve.get(qe),kt=be,kt.setIndex(Xt)),ue.isMesh)he.wireframe===!0?(b.setLineWidth(he.wireframeLinewidth*re()),kt.setMode(I.LINES)):kt.setMode(I.TRIANGLES);else if(ue.isLine){let Rn=he.linewidth;Rn===void 0&&(Rn=1),b.setLineWidth(Rn*re()),ue.isLineSegments?kt.setMode(I.LINES):ue.isLineLoop?kt.setMode(I.LINE_LOOP):kt.setMode(I.LINE_STRIP)}else ue.isPoints?kt.setMode(I.POINTS):ue.isSprite&&kt.setMode(I.TRIANGLES);if(ue.isBatchedMesh)if(we.get("WEBGL_multi_draw"))kt.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else{let Rn=ue._multiDrawStarts,Ge=ue._multiDrawCounts,zn=ue._multiDrawCount,vt=qe?ve.get(qe).bytesPerElement:1,gi=Y.get(he).currentProgram.getUniforms();for(let Oi=0;Oi<zn;Oi++)gi.setValue(I,"_gl_DrawID",Oi),kt.render(Rn[Oi]/vt,Ge[Oi])}else if(ue.isInstancedMesh)kt.renderInstances(Ye,cn,ue.count);else if(ge.isInstancedBufferGeometry){let Rn=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,Ge=Math.min(ge.instanceCount,Rn);kt.renderInstances(Ye,cn,Ge)}else kt.render(Ye,cn)};function Id(C,$,ge,he){k!==null&&C.isNodeMaterial&&k.setObject(he,C),se===!0&&Je.setState(C,ge,!1),C.transparent===!0&&C.side===Ut&&C.forceSinglePass===!1?(C.side=Wn,C.needsUpdate=!0,Dl(C,$,he),C.side=Yi,C.needsUpdate=!0,Dl(C,$,he),C.side=Ut):Dl(C,$,he)}this.compile=function(C,$,ge=null){ge===null&&(ge=C),k!==null&&k.renderStart(C,$,ge),M=Pe.get(ge),M.init($),_.push(M),ge.traverseVisible(function(ue){ue.isLight&&ue.layers.test($.layers)&&(M.pushLight(ue),ue.castShadow&&M.pushShadow(ue))}),C!==ge&&C.traverseVisible(function(ue){ue.isLight&&ue.layers.test($.layers)&&(M.pushLight(ue),ue.castShadow&&M.pushShadow(ue))}),M.setupLights(),k!==null&&k.updateLights(M.state.lightsArray),le=this.localClippingEnabled,se=Je.init(this.clippingPlanes,le),se===!0&&Je.setGlobalState(this.clippingPlanes,$),k!==null&&tt.render(M.state.shadowsArray,ge,$);let he=new Set;return C.traverse(function(ue){if(!(ue.isMesh||ue.isPoints||ue.isLine||ue.isSprite))return;let Be=ue.material;if(Be)if(Array.isArray(Be))for(let He=0;He<Be.length;He++){let Oe=Be[He];Id(Oe,ge,$,ue),he.add(Oe)}else Id(Be,ge,$,ue),he.add(Be)}),M=_.pop(),k!==null&&k.renderEnd(),he},this.compileAsync=function(C,$,ge=null){let he=this.compile(C,$,ge);return new Promise(ue=>{function Be(){if(he.forEach(function(He){let qe=Y.get(He).currentProgram;(qe===void 0||qe.isReady())&&he.delete(He)}),he.size===0){ue(C);return}setTimeout(Be,10)}we.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let fu=null;function jg(C){fu&&fu(C)}function Pd(){lr.stop()}function Ld(){lr.start()}let lr=new Em;lr.setAnimationLoop(jg),typeof self<"u"&&lr.setContext(self),this.setAnimationLoop=function(C){fu=C,$e.setAnimationLoop(C),C===null?lr.stop():lr.start()},$e.addEventListener("sessionstart",Pd),$e.addEventListener("sessionend",Ld),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(C,$);let ge=$e.enabled===!0&&$e.isPresenting===!0,he=A!==null&&(Q===null||ge)&&A.begin(R,Q);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),$e.enabled===!0&&$e.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&($e.cameraAutoUpdate===!0&&$e.updateCamera($),$=$e.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,$,Q),M=Pe.get(C,_.length),M.init($),M.state.textureUnits=ee.getTextureUnits(),_.push(M),de.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),ae.setFromProjectionMatrix(de,Ri,$.reversedDepth),le=this.localClippingEnabled,se=Je.init(this.clippingPlanes,le),S=Le.get(C,w.length),S.init(),w.push(S),$e.enabled===!0&&$e.isPresenting===!0){let He=R.xr.getDepthSensingMesh();He!==null&&du(He,$,-1/0,R.sortObjects)}du(C,$,0,R.sortObjects),S.finish(),k!==null&&k.updateLights(M.state.lightsArray),R.sortObjects===!0&&S.sort(P,ce),J=$e.enabled===!1||$e.isPresenting===!1||$e.hasDepthSensing()===!1,J&&ot.addToRenderList(S,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),se===!0&&Je.beginShadows();let ue=M.state.shadowsArray;if(tt.render(ue,C,$),se===!0&&Je.endShadows(),(he&&A.hasRenderPass())===!1){let He=S.opaque,Oe=S.transmissive;if(M.setupLights(),$.isArrayCamera){let qe=$.cameras;if(Oe.length>0)for(let Ke=0,at=qe.length;Ke<at;Ke++){let mt=qe[Ke];Ud(He,Oe,C,mt)}J&&ot.render(C);for(let Ke=0,at=qe.length;Ke<at;Ke++){let mt=qe[Ke];Dd(S,C,mt,mt.viewport)}}else Oe.length>0&&Ud(He,Oe,C,$),J&&ot.render(C),Dd(S,C,$)}Q!==null&&z===0&&(ee.updateMultisampleRenderTarget(Q),ee.updateRenderTargetMipmap(Q)),he&&A.end(R),C.isScene===!0&&C.onAfterRender(R,C,$),Ve.resetDefaultState(),K=-1,D=null,_.pop(),_.length>0?(M=_[_.length-1],ee.setTextureUnits(M.state.textureUnits),se===!0&&Je.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,w.pop(),w.length>0?S=w[w.length-1]:S=null,k!==null&&k.renderEnd()};function du(C,$,ge,he){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)ge=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLightProbeGrid)M.pushLightProbeGrid(C);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||C.intersectsFrustum(ae)){he&&me.setFromMatrixPosition(C.matrixWorld).applyMatrix4(de);let He=xe.update(C),Oe=C.material;Oe.visible&&S.push(C,He,Oe,ge,me.z,null,$)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||C.intersectsFrustum(ae))){let He=xe.update(C),Oe=C.material;if(he&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),me.copy(C.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),me.copy(He.boundingSphere.center)),me.applyMatrix4(C.matrixWorld).applyMatrix4(de)),Array.isArray(Oe)){let qe=He.groups;for(let Ke=0,at=qe.length;Ke<at;Ke++){let mt=qe[Ke],Ye=Oe[mt.materialIndex];Ye&&Ye.visible&&S.push(C,He,Ye,ge,me.z,mt,$)}}else Oe.visible&&S.push(C,He,Oe,ge,me.z,null,$)}}let Be=C.children;for(let He=0,Oe=Be.length;He<Oe;He++)du(Be[He],$,ge,he)}function Dd(C,$,ge,he){let{opaque:ue,transmissive:Be,transparent:He}=C;M.setupLightsView(ge),se===!0&&Je.setGlobalState(R.clippingPlanes,ge),he&&b.viewport(V.copy(he)),ue.length>0&&Ll(ue,$,ge),Be.length>0&&Ll(Be,$,ge),He.length>0&&Ll(He,$,ge),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function Ud(C,$,ge,he){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[he.id]===void 0){let Ye=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[he.id]=new Zn(1,1,{generateMipmaps:!0,type:Ye?Di:$n,minFilter:Xs,samples:Math.max(4,E.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let Be=M.state.transmissionRenderTarget[he.id],He=he.viewport||V;Be.setSize(He.z*R.transmissionResolutionScale,He.w*R.transmissionResolutionScale);let Oe=R.getRenderTarget(),qe=R.getActiveCubeFace(),Ke=R.getActiveMipmapLevel();R.setRenderTarget(Be),R.getClearColor(Te),q=R.getClearAlpha(),q<1&&R.setClearColor(16777215,.5),R.clear(),J&&ot.render(ge);let at=R.toneMapping;R.toneMapping=Pi;let mt=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),M.setupLightsView(he),se===!0&&Je.setGlobalState(R.clippingPlanes,he),Ll(C,ge,he),ee.updateMultisampleRenderTarget(Be),ee.updateRenderTargetMipmap(Be),we.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let At=0,cn=$.length;At<cn;At++){let Xt=$[At],{object:kt,geometry:Rn,material:Ge,group:zn}=Xt;if(Ge.side===Ut&&kt.layers.test(he.layers)){let vt=Ge.side;Ge.side=Wn,Ge.needsUpdate=!0,Nd(kt,ge,he,Rn,Ge,zn),Ge.side=vt,Ge.needsUpdate=!0,Ye=!0}}Ye===!0&&(ee.updateMultisampleRenderTarget(Be),ee.updateRenderTargetMipmap(Be))}R.setRenderTarget(Oe,qe,Ke),R.setClearColor(Te,q),mt!==void 0&&(he.viewport=mt),R.toneMapping=at}function Ll(C,$,ge){let he=$.isScene===!0?$.overrideMaterial:null;for(let ue=0,Be=C.length;ue<Be;ue++){let He=C[ue],{object:Oe,geometry:qe,group:Ke}=He,at=He.material;at.allowOverride===!0&&he!==null&&(at=he),Oe.layers.test(ge.layers)&&Nd(Oe,$,ge,qe,at,Ke)}}function Nd(C,$,ge,he,ue,Be){k!==null&&ue.isNodeMaterial&&k.setObject(C,ue),C.onBeforeRender(R,$,ge,he,ue,Be),C.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ue.onBeforeRender(R,$,ge,he,C,Be),ue.transparent===!0&&ue.side===Ut&&ue.forceSinglePass===!1?(ue.side=Wn,ue.needsUpdate=!0,R.renderBufferDirect(ge,$,he,ue,C,Be),ue.side=Yi,ue.needsUpdate=!0,R.renderBufferDirect(ge,$,he,ue,C,Be),ue.side=Ut):R.renderBufferDirect(ge,$,he,ue,C,Be),C.onAfterRender(R,$,ge,he,ue,Be)}function Dl(C,$,ge){$.isScene!==!0&&($=F);let he=Y.get(C),ue=M.state.lights,Be=M.state.shadowsArray,He=ue.state.version,Oe=Re.getParameters(C,ue.state,Be,$,ge,M.state.lightProbeGridArray),qe=Re.getProgramCacheKey(Oe),Ke=he.programs;he.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?$.environment:null,he.fog=$.fog;let at=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;he.envMap=ye.get(C.envMap||he.environment,at),he.envMapRotation=he.environment!==null&&C.envMap===null?$.environmentRotation:C.envMapRotation,Ke===void 0&&(C.addEventListener("dispose",ki),Ke=new Map,he.programs=Ke);let mt=Ke.get(qe);if(mt!==void 0){if(he.currentProgram===mt&&he.lightsStateVersion===He)return kd(C,Oe),mt}else Oe.uniforms=Re.getUniforms(C),k!==null&&C.isNodeMaterial&&k.build(C,ge,Oe),C.onBeforeCompile(Oe,R),mt=Re.acquireProgram(Oe,qe),Ke.set(qe,mt),he.uniforms=Oe.uniforms;let Ye=he.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ye.clippingPlanes=Je.uniform),kd(C,Oe),he.needsLights=n1(C),he.lightsStateVersion=He,he.needsLights&&(Ye.ambientLightColor.value=ue.state.ambient,Ye.lightProbe.value=ue.state.probe,Ye.sunLights.value=ue.state.sun,Ye.sunLightShadows.value=ue.state.sunShadow,Ye.directionalLights.value=ue.state.directional,Ye.directionalLightShadows.value=ue.state.directionalShadow,Ye.spotLights.value=ue.state.spot,Ye.spotLightShadows.value=ue.state.spotShadow,Ye.rectAreaLights.value=ue.state.rectArea,Ye.ltc_1.value=ue.state.rectAreaLTC1,Ye.ltc_2.value=ue.state.rectAreaLTC2,Ye.pointLights.value=ue.state.point,Ye.pointLightShadows.value=ue.state.pointShadow,Ye.hemisphereLights.value=ue.state.hemi,Ye.sunShadowMatrix.value=ue.state.sunShadowMatrix,Ye.sunShadowCascade.value=ue.state.sunShadowCascade,Ye.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,Ye.spotLightMatrix.value=ue.state.spotLightMatrix,Ye.spotLightMap.value=ue.state.spotLightMap,Ye.pointShadowMatrix.value=ue.state.pointShadowMatrix),he.lightProbeGrid=M.state.lightProbeGridArray.length>0,he.currentProgram=mt,he.uniformsList=null,mt}function Fd(C){if(C.uniformsList===null){let $=C.currentProgram.getUniforms();C.uniformsList=zo.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function kd(C,$){let ge=Y.get(C);ge.outputColorSpace=$.outputColorSpace,ge.batching=$.batching,ge.batchingColor=$.batchingColor,ge.instancing=$.instancing,ge.instancingColor=$.instancingColor,ge.instancingMorph=$.instancingMorph,ge.skinning=$.skinning,ge.morphTargets=$.morphTargets,ge.morphNormals=$.morphNormals,ge.morphColors=$.morphColors,ge.morphTargetsCount=$.morphTargetsCount,ge.numClippingPlanes=$.numClippingPlanes,ge.numIntersection=$.numClipIntersection,ge.vertexAlphas=$.vertexAlphas,ge.vertexTangents=$.vertexTangents,ge.toneMapping=$.toneMapping}function Qg(C,$){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;y.setFromMatrixPosition($.matrixWorld);for(let ge=0,he=C.length;ge<he;ge++){let ue=C[ge];if(ue.texture!==null&&ue.boundingBox.containsPoint(y))return ue}return null}function e1(C,$,ge,he,ue){$.isScene!==!0&&($=F),ee.resetTextureUnits();let Be=$.fog,He=he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial?$.environment:null,Oe=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:gt.workingColorSpace,qe=he.isMeshStandardMaterial||he.isMeshLambertMaterial&&!he.envMap||he.isMeshPhongMaterial&&!he.envMap,Ke=ye.get(he.envMap||He,qe),at=he.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,mt=!!ge.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),Ye=!!ge.morphAttributes.position,At=!!ge.morphAttributes.normal,cn=!!ge.morphAttributes.color,Xt=Pi;he.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Xt=R.toneMapping);let kt=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,Rn=kt!==void 0?kt.length:0,Ge=Y.get(he),zn=M.state.lights;if(se===!0&&(le===!0||C!==D)){let Vt=C===D&&he.id===K;Je.setState(he,C,Vt)}let vt=!1;he.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==zn.state.version||Ge.outputColorSpace!==Oe||ue.isBatchedMesh&&Ge.batching===!1||!ue.isBatchedMesh&&Ge.batching===!0||ue.isBatchedMesh&&Ge.batchingColor===!0&&ue._colorsTexture===null||ue.isBatchedMesh&&Ge.batchingColor===!1&&ue._colorsTexture!==null||ue.isInstancedMesh&&Ge.instancing===!1||!ue.isInstancedMesh&&Ge.instancing===!0||ue.isSkinnedMesh&&Ge.skinning===!1||!ue.isSkinnedMesh&&Ge.skinning===!0||ue.isInstancedMesh&&Ge.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&Ge.instancingColor===!1&&ue.instanceColor!==null||ue.isInstancedMesh&&Ge.instancingMorph===!0&&ue.morphTexture===null||ue.isInstancedMesh&&Ge.instancingMorph===!1&&ue.morphTexture!==null||Ge.envMap!==Ke||he.fog===!0&&Ge.fog!==Be||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==Je.numPlanes||Ge.numIntersection!==Je.numIntersection)||Ge.vertexAlphas!==at||Ge.vertexTangents!==mt||Ge.morphTargets!==Ye||Ge.morphNormals!==At||Ge.morphColors!==cn||Ge.toneMapping!==Xt||Ge.morphTargetsCount!==Rn||!!Ge.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(vt=!0):(vt=!0,Ge.__version=he.version);let gi=Ge.currentProgram;vt===!0&&(gi=Dl(he,$,ue),k&&he.isNodeMaterial&&k.onUpdateProgram(he,gi,Ge));let Oi=!1,As=!1,Wr=!1,Pt=gi.getUniforms(),an=Ge.uniforms;if(b.useProgram(gi.program)&&(Oi=!0,As=!0,Wr=!0),he.id!==K&&(K=he.id,As=!0),Ge.needsLights){let Vt=Qg(M.state.lightProbeGridArray,ue);Ge.lightProbeGrid!==Vt&&(Ge.lightProbeGrid=Vt,As=!0)}if(Oi||D!==C){b.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Pt.setValue(I,"projectionMatrix",C.projectionMatrix),Pt.setValue(I,"viewMatrix",C.matrixWorldInverse);let Cs=Pt.map.cameraPosition;Cs!==void 0&&Cs.setValue(I,_e.setFromMatrixPosition(C.matrixWorld)),E.logarithmicDepthBuffer&&Pt.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&Pt.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),D!==C&&(D=C,As=!0,Wr=!0)}if(Ge.needsLights&&(zn.state.sunShadowMap.length>0&&Pt.setValue(I,"sunShadowMap",zn.state.sunShadowMap,ee),zn.state.directionalShadowMap.length>0&&Pt.setValue(I,"directionalShadowMap",zn.state.directionalShadowMap,ee),zn.state.spotShadowMap.length>0&&Pt.setValue(I,"spotShadowMap",zn.state.spotShadowMap,ee),zn.state.pointShadowMap.length>0&&Pt.setValue(I,"pointShadowMap",zn.state.pointShadowMap,ee)),ue.isSkinnedMesh){Pt.setOptional(I,ue,"bindMatrix"),Pt.setOptional(I,ue,"bindMatrixInverse");let Vt=ue.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),Pt.setValue(I,"boneTexture",Vt.boneTexture,ee))}ue.isBatchedMesh&&(Pt.setOptional(I,ue,"batchingTexture"),Pt.setValue(I,"batchingTexture",ue._matricesTexture,ee),Pt.setOptional(I,ue,"batchingIdTexture"),Pt.setValue(I,"batchingIdTexture",ue._indirectTexture,ee),Pt.setOptional(I,ue,"batchingColorTexture"),ue._colorsTexture!==null&&Pt.setValue(I,"batchingColorTexture",ue._colorsTexture,ee));let Es=ge.morphAttributes;if((Es.position!==void 0||Es.normal!==void 0||Es.color!==void 0)&&j.update(ue,ge,gi),(As||Ge.receiveShadow!==ue.receiveShadow)&&(Ge.receiveShadow=ue.receiveShadow,Pt.setValue(I,"receiveShadow",ue.receiveShadow)),(he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial)&&he.envMap===null&&$.environment!==null&&(an.envMapIntensity.value=$.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=n2()),As){if(Pt.setValue(I,"toneMappingExposure",R.toneMappingExposure),Ge.needsLights&&t1(an,Wr),Be&&he.fog===!0&&Xe.refreshFogUniforms(an,Be),Xe.refreshMaterialUniforms(an,he,G,N,M.state.transmissionRenderTarget[C.id]),Ge.needsLights&&Ge.lightProbeGrid){let Vt=Ge.lightProbeGrid;an.probesSH.value=Vt.texture,an.probesMin.value.copy(Vt.boundingBox.min),an.probesMax.value.copy(Vt.boundingBox.max),an.probesResolution.value.copy(Vt.resolution)}zo.upload(I,Fd(Ge),an,ee)}if(he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(zo.upload(I,Fd(Ge),an,ee),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&Pt.setValue(I,"center",ue.center),Pt.setValue(I,"modelViewMatrix",ue.modelViewMatrix),Pt.setValue(I,"normalMatrix",ue.normalMatrix),Pt.setValue(I,"modelMatrix",ue.matrixWorld),he.uniformsGroups!==void 0){let Vt=he.uniformsGroups;for(let Cs=0,Xr=Vt.length;Cs<Xr;Cs++){let Bd=Vt[Cs];Ae.update(Bd,gi),Ae.bind(Bd,gi)}}return gi}function t1(C,$){C.ambientLightColor.needsUpdate=$,C.lightProbe.needsUpdate=$,C.sunLights.needsUpdate=$,C.sunLightShadows.needsUpdate=$,C.directionalLights.needsUpdate=$,C.directionalLightShadows.needsUpdate=$,C.pointLights.needsUpdate=$,C.pointLightShadows.needsUpdate=$,C.spotLights.needsUpdate=$,C.spotLightShadows.needsUpdate=$,C.rectAreaLights.needsUpdate=$,C.hemisphereLights.needsUpdate=$}function n1(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(C,$,ge){let he=Y.get(C);he.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),Y.get(C.texture).__webglTexture=$,Y.get(C.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:ge,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,$){let ge=Y.get(C);ge.__webglFramebuffer=$,ge.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(C,$=0,ge=0){Q=C,Z=$,z=ge;let he=null,ue=!1,Be=!1;if(C){let Oe=Y.get(C);if(Oe.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(I.FRAMEBUFFER,Oe.__webglFramebuffer),V.copy(C.viewport),W.copy(C.scissor),oe=C.scissorTest,b.viewport(V),b.scissor(W),b.setScissorTest(oe),K=-1;return}else if(Oe.__webglFramebuffer===void 0)ee.setupRenderTarget(C);else if(Oe.__hasExternalTextures)ee.rebindTextures(C,Y.get(C.texture).__webglTexture,Y.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let at=C.depthTexture;if(Oe.__boundDepthTexture!==at){if(at!==null&&Y.has(at)&&(C.width!==at.image.width||C.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(C)}}let qe=C.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Be=!0);let Ke=Y.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ke[$])?he=Ke[$][ge]:he=Ke[$],ue=!0):C.samples>0&&ee.useMultisampledRTT(C)===!1?he=Y.get(C).__webglMultisampledFramebuffer:Array.isArray(Ke)?he=Ke[ge]:he=Ke,V.copy(C.viewport),W.copy(C.scissor),oe=C.scissorTest}else V.copy(fe).multiplyScalar(G).floor(),W.copy(Me).multiplyScalar(G).floor(),oe=Se;if(ge!==0&&(he=X),b.bindFramebuffer(I.FRAMEBUFFER,he)&&b.drawBuffers(C,he),b.viewport(V),b.scissor(W),b.setScissorTest(oe),ue){let Oe=Y.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+$,Oe.__webglTexture,ge)}else if(Be){let Oe=$;for(let qe=0;qe<C.textures.length;qe++){let Ke=Y.get(C.textures[qe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+qe,Ke.__webglTexture,ge,Oe)}}else if(C!==null&&ge!==0){let Oe=Y.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Oe.__webglTexture,ge)}K=-1};function Od(C){let $=Y.get(C);return($.__readFormat!==C.format||$.__readType!==C.type)&&($.__readFormat=C.format,$.__readType=C.type,$.__formatReadable=E.textureFormatReadable(C.format),$.__typeReadable=E.textureTypeReadable(C.type)),$}this.readRenderTargetPixels=function(C,$,ge,he,ue,Be,He,Oe=0){if(!(C&&C.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Y.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(qe=qe[He]),qe){b.bindFramebuffer(I.FRAMEBUFFER,qe);try{let Ke=C.textures[Oe],at=Ke.format,mt=Ke.type;C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Oe);let Ye=Od(Ke);if(Ye.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=C.width-he&&ge>=0&&ge<=C.height-ue&&I.readPixels($,ge,he,ue,Ue.convert(at),Ue.convert(mt),Be)}finally{let Ke=Q!==null?Y.get(Q).__webglFramebuffer:null;b.bindFramebuffer(I.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(C,$,ge,he,ue,Be,He,Oe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Y.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(qe=qe[He]),qe)if($>=0&&$<=C.width-he&&ge>=0&&ge<=C.height-ue){b.bindFramebuffer(I.FRAMEBUFFER,qe);let Ke=C.textures[Oe],at=Ke.format,mt=Ke.type;C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Oe);let Ye=Od(Ke);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,At),I.bufferData(I.PIXEL_PACK_BUFFER,Be.byteLength,I.STREAM_READ),I.readPixels($,ge,he,ue,Ue.convert(at),Ue.convert(mt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let cn=Q!==null?Y.get(Q).__webglFramebuffer:null;b.bindFramebuffer(I.FRAMEBUFFER,cn);let Xt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Jp(I,Xt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,At),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Be),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(At),I.deleteSync(Xt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,$=null,ge=0){let he=Math.pow(2,-ge),ue=Math.floor(C.image.width*he),Be=Math.floor(C.image.height*he),He=$!==null?$.x:0,Oe=$!==null?$.y:0;ee.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,ge,0,0,He,Oe,ue,Be),b.unbindTexture()},this.copyTextureToTexture=function(C,$,ge=null,he=null,ue=0,Be=0){let He,Oe,qe,Ke,at,mt,Ye,At,cn,Xt=C.isCompressedTexture?C.mipmaps[Be]:C.image;if(ge!==null)He=ge.max.x-ge.min.x,Oe=ge.max.y-ge.min.y,qe=ge.isBox3?ge.max.z-ge.min.z:1,Ke=ge.min.x,at=ge.min.y,mt=ge.isBox3?ge.min.z:0;else{let an=Math.pow(2,-ue);He=Math.floor(Xt.width*an),Oe=Math.floor(Xt.height*an),C.isDataArrayTexture?qe=Xt.depth:C.isData3DTexture?qe=Math.floor(Xt.depth*an):qe=1,Ke=0,at=0,mt=0}he!==null?(Ye=he.x,At=he.y,cn=he.z):(Ye=0,At=0,cn=0);let kt=Ue.convert($.format),Rn=Ue.convert($.type),Ge;$.isData3DTexture?(ee.setTexture3D($,0),Ge=I.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ee.setTexture2DArray($,0),Ge=I.TEXTURE_2D_ARRAY):(ee.setTexture2D($,0),Ge=I.TEXTURE_2D),b.activeTexture(I.TEXTURE0),b.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,$.flipY),b.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),b.pixelStorei(I.UNPACK_ALIGNMENT,$.unpackAlignment);let zn=b.getParameter(I.UNPACK_ROW_LENGTH),vt=b.getParameter(I.UNPACK_IMAGE_HEIGHT),gi=b.getParameter(I.UNPACK_SKIP_PIXELS),Oi=b.getParameter(I.UNPACK_SKIP_ROWS),As=b.getParameter(I.UNPACK_SKIP_IMAGES);b.pixelStorei(I.UNPACK_ROW_LENGTH,Xt.width),b.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Xt.height),b.pixelStorei(I.UNPACK_SKIP_PIXELS,Ke),b.pixelStorei(I.UNPACK_SKIP_ROWS,at),b.pixelStorei(I.UNPACK_SKIP_IMAGES,mt);let Wr=C.isDataArrayTexture||C.isData3DTexture,Pt=$.isDataArrayTexture||$.isData3DTexture;if(C.isDepthTexture){let an=Y.get(C),Es=Y.get($),Vt=Y.get(an.__renderTarget),Cs=Y.get(Es.__renderTarget);b.bindFramebuffer(I.READ_FRAMEBUFFER,Vt.__webglFramebuffer),b.bindFramebuffer(I.DRAW_FRAMEBUFFER,Cs.__webglFramebuffer);for(let Xr=0;Xr<qe;Xr++)Wr&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Y.get(C).__webglTexture,ue,mt+Xr),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Y.get($).__webglTexture,Be,cn+Xr)),I.blitFramebuffer(Ke,at,He,Oe,Ye,At,He,Oe,I.DEPTH_BUFFER_BIT,I.NEAREST);b.bindFramebuffer(I.READ_FRAMEBUFFER,null),b.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(ue!==0||C.isRenderTargetTexture||Y.has(C)){let an=Y.get(C),Es=Y.get($);b.bindFramebuffer(I.READ_FRAMEBUFFER,U),b.bindFramebuffer(I.DRAW_FRAMEBUFFER,H);for(let Vt=0;Vt<qe;Vt++)Wr?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,an.__webglTexture,ue,mt+Vt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,an.__webglTexture,ue),Pt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Es.__webglTexture,Be,cn+Vt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Es.__webglTexture,Be),ue!==0?I.blitFramebuffer(Ke,at,He,Oe,Ye,At,He,Oe,I.COLOR_BUFFER_BIT,I.NEAREST):Pt?I.copyTexSubImage3D(Ge,Be,Ye,At,cn+Vt,Ke,at,He,Oe):I.copyTexSubImage2D(Ge,Be,Ye,At,Ke,at,He,Oe);b.bindFramebuffer(I.READ_FRAMEBUFFER,null),b.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Pt?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(Ge,Be,Ye,At,cn,He,Oe,qe,kt,Rn,Xt.data):$.isCompressedArrayTexture?I.compressedTexSubImage3D(Ge,Be,Ye,At,cn,He,Oe,qe,kt,Xt.data):I.texSubImage3D(Ge,Be,Ye,At,cn,He,Oe,qe,kt,Rn,Xt):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Be,Ye,At,He,Oe,kt,Rn,Xt.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Be,Ye,At,Xt.width,Xt.height,kt,Xt.data):I.texSubImage2D(I.TEXTURE_2D,Be,Ye,At,He,Oe,kt,Rn,Xt);b.pixelStorei(I.UNPACK_ROW_LENGTH,zn),b.pixelStorei(I.UNPACK_IMAGE_HEIGHT,vt),b.pixelStorei(I.UNPACK_SKIP_PIXELS,gi),b.pixelStorei(I.UNPACK_SKIP_ROWS,Oi),b.pixelStorei(I.UNPACK_SKIP_IMAGES,As),Be===0&&$.generateMipmaps&&I.generateMipmap(Ge),b.unbindTexture()},this.initRenderTarget=function(C){Y.get(C).__webglFramebuffer===void 0&&ee.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ee.setTextureCube(C,0):C.isData3DTexture?ee.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ee.setTexture2DArray(C,0):ee.setTexture2D(C,0),b.unbindTexture()},this.resetState=function(){Z=0,z=0,Q=null,b.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};function Um(n){let e=new kn({color:3153972,roughness:.42,metalness:.42}),t=new kn({color:15907176,metalness:.5}),i=new En(1),s=new ci(1,1),r=new yi(1,.085,5,12),o=new St({color:16774334});function a(c){let h=new pt;n.add(h);let d=new St,u=(p,m,v,T,y,S,M,w)=>{let _=new ft(p,m);return _.position.set(v,T,y),_.scale.set(S,M,w),h.add(_),_};u(s,e,0,0,0,.53,.49,.48),u(c?i:s,d,0,.08,.28,.47,.44,.35);let f=u(r,t,0,0,0,.58,.58,.58);f.rotation.x=Math.PI/2;let g=[];for(let p of[-1,1]){if(c)u(i,t,p*.53,0,0,.13,.69,.17),u(i,d,p*.49,-.58,0,.085,.23,.1);else{let m=u(i,t,p*.68,.16,-.02,.49,.11,.31);g.push([p,m]),u(i,d,p*.32,.49,-.12,.08,.24,.08).rotation.z=-p*.34}u(s,e,p*.16,.24,.55,.135,.12,.09).rotation.z=-p*.2,u(s,o,p*.16,.28,.62,.05,.055,.05)}c&&(u(i,e,0,.52,0,.78,.31,.75),u(i,d,0,.86,0,.17,.26,.17),u(i,t,0,-.5,0,.45,.31,.45));let x=u(s,new St({color:1051172,transparent:!0,opacity:.46,depthWrite:!1}),0,-1,0,.51,.01,.46);return{root:h,light:d,ring:f,shade:x,wings:g}}let l={};return c=>{for(let h of Object.values(l))h.root.visible=!1;for(let h of c.vault?.mobs??[]){let d=h.kind==="lantern",{root:u,light:f,ring:g,shade:x,wings:p}=l[h.kind]??=a(d),m=c.tick*.02,v=(d?1.06:.79)+.1*Math.sin(m*5+h.id);u.visible=!0,u.position.set(h.x,v,h.z),x.position.y=.04-v,u.rotation.y=.48*Math.sin(h.angle),g.rotation.y=m*1.6,f.color.setHex(h.hurt||h.until&&c.tick%12<4?16775655:d?12748031:16737324);for(let[T,y]of p)y.rotation.z=T*(.36+.46*Math.sin(m*24))}}}function Nm(n,e,t,i){let{warning:s,boss:r,second:o}=n.vault;e.save();let[a,l]=t(0,0,0),c=t(1,0,0)[0]-a,h=t(0,0,1)[1]-l;if(i2(n,e,t,i,c,h),s2(n,e,t,i,c,h),n.vault.fountain){let d=n.vault.fountain,[u,f]=t(d.x,.05,d.z);e.save(),e.fillStyle="#116052aa",e.strokeStyle="#74ffe0",e.lineWidth=2.7,e.beginPath(),e.ellipse(u,f,1.15*c,1.15*h,0,0,2*Math.PI),e.fill(),e.stroke(),e.translate(u,f),e.rotate(.016*n.tick),e.setLineDash([4,6]),e.beginPath(),e.arc(0,0,.76*h,0,2*Math.PI),e.stroke(),e.restore(),e.fillStyle="#9dffde",e.fillRect(u-12,f-3,24,6),e.fillRect(u-3,f-12,6,24),i("\u6E05\u5F39 +25",u,d.z<0?f+1.15*h+22:f-1.15*h-9,18,"#a5ffe2")}if(r){let d=n.actors[1],[u,f]=t(d.x,.03,d.z),g=o?"#ff7458":"#ffc866";e.save(),e.translate(u,f),e.scale(c,h),e.rotate(n.tick*.008),e.strokeStyle=g,e.lineWidth=.035,e.setLineDash([.68,.17]),e.beginPath(),e.arc(0,0,1.37,0,Math.PI*2),e.stroke(),e.fillStyle=g;for(let x=0;x<8;x++)e.rotate(Math.PI/4),e.beginPath(),e.moveTo(1.25,0),e.lineTo(1.5,.1),e.lineTo(o?2:1.69,0),e.lineTo(1.5,-.1),e.fill();e.restore()}if(s){let[d,u]=t(s.x,.14,s.z),f=1-(s.until-n.tick)/50;e.lineWidth=2.4;for(let g of s.angles){let x=nn(s,g,is(n,s,g,22,.29)),[p,m]=t(x.x,.14,x.z),v=e.createLinearGradient(d,u,p,m);v.addColorStop(0,"#fff4b5"),v.addColorStop(1,"#ffb62fa8"),e.strokeStyle=v,e.setLineDash([10,8]),e.lineDashOffset=-f*36,e.beginPath(),e.moveTo(d,u),e.lineTo(p,m),e.stroke()}e.setLineDash([]),e.lineWidth=5,e.strokeStyle="#ffda75",e.beginPath(),e.ellipse(d,u,c,h,0,-Math.PI/2,Math.PI*(f*2-.5)),e.stroke()}e.lineCap="round";for(let d of n.shots){if(d.kind!=="orb")continue;let[u,f]=t(d.x,.62,d.z),[g,x]=t(d.x-d.vx*.11,.62,d.z-d.vz*.11),p=d.r*c,m=d.seat?"#ff783d":"#5cfff3",v=e.createLinearGradient(g,x,u,f);v.addColorStop(0,m+"00"),v.addColorStop(1,m),e.strokeStyle=v,e.lineWidth=p*1.2,e.beginPath(),e.moveTo(g,x),e.lineTo(u,f),e.stroke(),e.fillStyle=m,e.strokeStyle="#231625",e.lineWidth=2,e.beginPath(),e.arc(u,f,p,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#fffadd",e.beginPath(),e.arc(u,f,p*.56,0,Math.PI*2),e.fill()}e.restore()}function i2(n,e,t,i,s,r){let o=(a,l,c,h)=>{let[d,u]=t(a.x,.09,a.z);e.beginPath(),e.ellipse(d,u,s*l,r*l,0,0,Math.PI*2),e.strokeStyle=c,e.fillStyle=c,e.lineWidth=2.6,e.stroke(),e.globalAlpha=h,e.fill(),e.globalAlpha=1};for(let a of n.vault.rings){let l=(a.until-n.tick)/19;o(a,a.r*(1-l*l),a.won?"#72ffe1":"#ff733c",l*.32)}n.vault.moon&&o(n.vault.moon,n.vault.moon.r,"#74fffb",.1);for(let a of n.vault.mobs){let[l,c]=t(a.x,.07,a.z),h=a.kind==="lantern",d=h?"#e0a4ff":"#ff994d";if(a.until){let f=1-(a.until-n.tick)/(h?48:53);if(!h)o(a,qr,"#ff5937",.07+.09*f),o(a,qr*f,"#ffae56",.12);else{let g=nn(a,a.angle,is(n,a,a.angle,22,.29)),[x,p]=t(g.x,.07,g.z);e.save(),e.lineWidth=3,e.strokeStyle=d,e.setLineDash([12,7]),e.lineDashOffset=-f*24,e.beginPath(),e.moveTo(l,c),e.lineTo(x,p),e.stroke(),e.restore()}}let u=c-(h?76:57);e.fillStyle="#100f1dda",e.fillRect(l-21,u,42,7),e.fillStyle=d,e.fillRect(l-20,u+1,40*a.hp/a.maxHp,5),i(a.until?(h?"\u9501\u5B9A":"\u7206\u7834")+" "+((a.until-n.tick)*.02).toFixed(1):Ul[a.kind],l,u-4,17,d)}}function s2(n,e,t,i,s,r){let o=n.vault.secret;if(!o||o.found)return;let a=n.obstacles[o.pillar];if(!a)return;let[l,c]=t(a.x,.05,a.z),[h,d]=t(a.x,o.loose?1.1:2.2,a.z),u=n.tick/50;e.save(),e.fillStyle="#ffbb2615",e.strokeStyle="#ffc359",e.lineWidth=2.8,e.beginPath(),e.ellipse(l,c,s*1.48,r*1.48,0,0,Math.PI*2),e.fill(),e.setLineDash([6,6]),e.lineDashOffset=-u*12,e.stroke(),e.setLineDash([]),e.translate(h,d+3*Math.sin(u*3));let f=o.loose?25:17;e.rotate(Math.PI/4),e.fillStyle="#312010",e.shadowColor="#ffb533",e.shadowBlur=12,e.fillRect(-f,-f,f*2,f*2),e.strokeRect(-f,-f,f*2,f*2),e.shadowBlur=0,e.strokeStyle="#ffe5a3",e.lineWidth=4,e.beginPath(),e.arc(0,-f*.4,f*.29,0,Math.PI*2),e.moveTo(0,-f*.1),e.lineTo(0,f*.63),e.lineTo(f*.3,f*.63),e.moveTo(0,f*.28),e.lineTo(f*.28,f*.28),e.stroke(),e.restore(),i(o.loose?"\u62FE\u53D6\u5BC6\u94A5":"\u51FB\u788E",h,d-f-13,17,"#ffe198")}function Zs(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new bt,c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Fm(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][u]);let g=Fm(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Fm(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ot(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<t;g++){let x=h.getComponent(u,g);a.setComponent(u+d,g,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var km={duelist:{width:.32,hips:.17,arm:.86,boot:.105,dark:795696,cloth:2312283,armor:3765123,trim:11137756,accent:1166777,light:10878959,skin:14263425,shade:9920086,hair:4466463},breaker:{width:.45,hips:.23,arm:1.28,boot:.145,dark:2432040,cloth:5056824,armor:10045750,trim:16757627,accent:14371367,light:16767138,skin:11827031,shade:6897997,hair:3876661},arcanist:{width:.33,hips:.18,arm:.93,boot:.1,dark:2168120,cloth:4665444,armor:6635664,trim:15385211,accent:11631850,light:16374783,skin:10842713,shade:6439764,hair:14861779},ranger:{width:.28,hips:.174,arm:.82,boot:.096,dark:2108712,cloth:3041085,armor:6657604,trim:15780215,accent:11066465,light:15269800,skin:14854279,shade:12153942,hair:11948073},shade:{width:.265,hips:.152,arm:.83,boot:.092,dark:2168352,cloth:4268076,armor:7417921,trim:13800589,accent:13120854,light:16750753,skin:13276803,shade:8080982,hair:2102561},warden:{width:.405,hips:.218,arm:1.18,boot:.13,dark:1516354,cloth:2506361,armor:4024244,trim:15517308,accent:5410282,light:14543615,skin:11847387,shade:4609652,hair:2437967}},Ur=n=>Math.max(0,Math.min(1,n)),fi=n=>{let e=Ur(n);return e*e*(3-2*e)},Om=ko.lerp,Vm=new B(0,1,0),r2=new B(0,-1,0);function nd(n,e=0,t=0,i=0){let s=new pt;return s.position.set(e,t,i),n.add(s),s}function Go(n,e,t,i,s,r,o=0,a=0,l=0){let c=t.index?t.toNonIndexed():t;c!==t&&t.dispose(),c.deleteAttribute("uv"),c.rotateX(o).rotateY(a).rotateZ(l).translate(i,s,r);let h=new Fe(e),d=new Float32Array(3*c.attributes.position.count);for(let u=0;u<d.length;u+=3)h.toArray(d,u);c.setAttribute("color",new Ot(d,3)),n.pieces.push(c)}function Yt(n,e,t,i,s,r,o,a,l=0,c=0,h=0){Go(n,e,new Fn(r,o,a),t,i,s,l,c,h)}function ht(n,e,t,i,s,r,o,a,l=0,c=0,h=0){Go(n,e,new ci(1,0).scale(r,o,a),t,i,s,l,c,h)}function Nt(n,e,t,i,s,r,o,a,l=1,c=8,h=0){let d=new An(r,o,a,c).scale(1,1,l);Go(n,e,d,t,i,s,0,0,h)}function ut(n,e,t,i,s,r,o=6){let a=new B(...t),l=new B(...i).sub(a),c=new An(r,s,l.length(),o),h=new Tn().setFromUnitVectors(Vm,l.clone().normalize());c.applyQuaternion(h),a.addScaledVector(l,.5),Go(n,e,c,a.x,a.y,a.z)}function Bt(n,e,t,i,s,r=0,o=0,a=0){let l=new Ii;l.moveTo(...t[0]);for(let h of t.slice(1))l.lineTo(...h);l.closePath();let c=new Ar(l,{depth:s,bevelEnabled:!1});Go(n,e,c,r,o,i,0,0,a)}function sd(n,e,t,i,s,r,o,a=0,l=0){Go(n,e,new yi(r,o,5,18),t,i,s,a,l)}function xs(n,e,t,i,s,r){let o=[[0,r],[r*.68,0],[0,-r],[-r*.68,0]];Bt(n,e.trim,o,s,.02,t,i),ht(n,e.light,t,i,s+.027,r*.36,r*.58,r*.24)}function o2(n,e,t){let i=e.width;if(Nt(n,e.cloth,0,.335,0,i,i*.63,.59,.72,10),Nt(n,e.dark,0,.11,0,i*.73,i*.73,.12,.78,10),Nt(n,e.trim,0,.153,0,i*.74,i*.74,.022,.79,10),xs(n,e,0,.113,i*.58,.052),t==="breaker"){ht(n,e.armor,0,.444,.125,.43,.235,.232);let s=[[-.32,.07],[0,-.032],[.32,.07],[.25,-.01],[0,-.1],[-.25,-.01]];for(let r=0;r<3;r++)Bt(n,r===0?e.trim:e.dark,s,.287,.027,0,.495-r*.09);xs(n,e,0,.518,.321,.075),Nt(n,e.dark,0,.654,0,.224,.264,.108,.9,10),Yt(n,e.accent,.05,.009,.27,.222,.285,.04,-.12,0,-.14);return}if(t==="ranger"){Bt(n,e.armor,[[-.262,.59],[.214,.582],[.188,.235],[0,.172],[-.185,.258]],.155,.036),ut(n,6505519,[-.24,.605,.188],[.162,.183,.202],.036,.028),xs(n,e,-.11,.477,.215,.045),ut(n,6898734,[-.255,.94,-.257],[.186,.116,-.231],.094,.077,8),ut(n,e.trim,[-.255,.94,-.257],[-.221,.876,-.255],.099,.099,8);for(let s of[-.057,0,.052])ut(n,e.trim,[-.223+s,.884,-.253],[-.389+s,1.194,-.269],.013,.013),ht(n,e.light,-.365+s,1.164,-.267,.033,.075,.018,0,0,.49);return}if(t==="shade"){Bt(n,e.armor,[[-.325,.606],[.29,.625],[.259,.482],[.08,.432],[-.275,.512]],.145,.055);for(let s of[-1,1])ut(n,e.dark,[s*.263,.55,.195],[-s*.168,.187,.162],.037,.028),ut(n,e.accent,[s*.25,.523,.22],[-s*.162,.193,.182],.009,.009);return}if(t==="warden"){let s=[[-.358,.572],[-.23,.651],[.23,.651],[.358,.572],[.27,.314],[0,.206],[-.27,.314]];Bt(n,e.skin,s,.17,.12),Bt(n,e.armor,s.map(([r,o])=>[r*.91,o*.86+.054]),.29,.034),xs(n,e,0,.494,.329,.123);for(let r of[-1,1])ut(n,e.trim,[r*.311,.52,.32],[0,.283,.322],.015,.015);Nt(n,e.skin,0,.646,0,.18,.235,.095,.85,10);return}for(let s of[-1,1]){let r=[s*i*.83,.59],o=[s*(t==="duelist"?-.11:.06),.245];Bt(n,e.armor,[r,[s*i,.515],[s*i*.67,.245],o],.168,.022),ut(n,e.trim,[...r,.195],[...o,.195],.013,.017)}if(t==="duelist")Nt(n,e.accent,0,.657,.005,.177,.243,.13,.91,9,-.13),Bt(n,1485994,[[-.22,.062],[.206,.1],[.13,-.045],[.027,-.102],[-.115,-.042]],.166,.06,0,.617),Yt(n,e.light,.035,.652,.232,.214,.023,.008,0,0,.12);else{Nt(n,e.dark,0,.625,0,.153,.223,.106,.92,10),xs(n,e,0,.512,.199,.085);for(let s of[-.2,.2])ut(n,e.trim,[s,.555,.187],[s*.72,.417,.218],.011,.009),ht(n,e.accent,s*.72,.401,.225,.021,.041,.012)}}function a2(n,e,t){if(t==="warden"){ht(n,e.skin,0,.206,.006,.252,.279,.244),ht(n,e.armor,0,.311,.029,.259,.189,.242),Bt(n,e.shade,[[-.217,.24],[.217,.24],[.207,.049],[0,-.014],[-.207,.049]],.175,.08),Yt(n,e.dark,0,.194,.261,.343,.05,.039),Yt(n,e.light,0,.199,.285,.229,.019,.013);for(let i of[-1,1])ut(n,e.trim,[i*.19,.238,.24],[i*.098,.064,.267],.019,.018),Yt(n,e.dark,i*.056,.09,.264,.022,.057,.021);Bt(n,e.trim,[[-.036,.25],[0,.306],[.036,.25],[0,.157]],.272,.033),ut(n,e.trim,[0,.408,.107],[0,.526,-.109],.072,.042),ht(n,e.accent,0,.509,-.1,.083,.09,.233,-.29);return}if(t==="shade"){Nt(n,e.dark,0,-.023,0,.111,.133,.14),ht(n,e.armor,0,.197,-.02,.246,.267,.235),ht(n,e.cloth,0,.321,-.052,.249,.217,.24,-.19),Bt(n,e.dark,[[-.194,.257],[0,.289],[.194,.257],[.156,.058],[0,.012],[-.156,.058]],.177,.051);for(let i of[-1,1])Yt(n,e.light,i*.083,.204,.234,.079,.027,.012,0,0,i*.13),ut(n,e.armor,[i*.02,.284,.229],[i*.193,.227,.218],.025,.035);Bt(n,e.accent,[[-.176,.135],[0,.166],[.176,.135],[.126,.072],[0,.035],[-.126,.072]],.222,.036);return}Nt(n,e.shade,0,-.036,0,.093,.1,.16),ht(n,e.skin,0,.167,.044,.214,.235,.197);for(let i of[-1,1])ht(n,e.shade,i*.183,.132,.028,.063,.087,.054),Yt(n,e.dark,i*.084,.195,.212,.075,.022,.012,0,0,i*.15),Yt(n,e.trim,i*.085,.196,.222,.021,.015,.007);if(ht(n,e.skin,0,.159,.221,.036,.052,.048),ht(n,e.hair,0,.263,-.016,.221,.198,.215),t==="ranger")ut(n,e.hair,[-.135,.344,.098],[.17,.183,.136],.09,.007),ut(n,15039033,[-.121,.362,.145],[.143,.215,.178],.038,.005),ut(n,e.hair,[-.137,.306,.108],[-.179,.081,.088],.061,.01),ht(n,e.trim,-.187,.104,.125,.026,.041,.02),Yt(n,10111826,0,.079,.207,.055,.012,.016);else if(t==="duelist")ut(n,e.hair,[.094,.337,.12],[-.206,.126,.145],.112,.006),ut(n,10667476,[.065,.376,.142],[-.181,.164,.166],.039,.004),ut(n,e.hair,[.109,.341,.132],[.21,.217,.106],.084,.01),ht(n,e.trim,-.198,.081,.097,.024,.04,.025),Bt(n,e.dark,[[-.177,.024],[.177,.017],[.142,-.052],[0,-.096],[-.12,-.068]],.135,.064,0,.09);else if(t==="breaker"){ht(n,e.dark,0,.189,-.02,.265,.291,.235),ht(n,e.armor,0,.295,.006,.264,.181,.251),Bt(n,e.dark,[[-.232,.07],[.232,.07],[.194,-.047],[0,-.131],[-.194,-.047]],.17,.091,0,.123),Bt(n,e.trim,[[-.211,.04],[0,0],[.211,.04],[.178,.002],[0,-.042],[-.178,.002]],.248,.023,0,.193),Yt(n,e.accent,0,.312,.087,.098,.202,.241,-.2);for(let i of[-1,1])Yt(n,e.light,i*.106,.182,.278,.105,.018,.012,0,0,i*.23),ht(n,e.armor,i*.209,.139,.07,.095,.181,.125,0,0,i*.2)}else{ht(n,e.hair,0,.062,.153,.135,.083,.093),ut(n,e.hair,[-.022,.075,.18],[-.08,-.183,.155],.095,.008,5);for(let i of[-1,1])ut(n,e.hair,[0,.131,.222],[i*.125,.066,.18],.022,.009);Nt(n,e.dark,0,.365,-.008,.448,.475,.045,.87,16,-.1),Nt(n,e.trim,0,.381,-.008,.455,.461,.021,.87,16,-.1),Nt(n,e.armor,0,.411,-.008,.262,.446,.056,.87,16,-.1),ut(n,e.cloth,[.007,.435,-.01],[.086,.678,-.062],.257,.127,9),ut(n,e.armor,[.083,.675,-.06],[.223,.855,-.122],.125,.006,8),Nt(n,e.trim,.014,.46,-.02,.221,.245,.034,.96,10,-.21),xs(n,e,-.057,.469,.229,.068)}}function l2(n,e,t,i,s,r){let o=i.arm;if(Nt(n,i.cloth,0,-.169,0,o*.135,o*.109,.353),s==="breaker"){ht(n,i.armor,r*.033,-.058,.012,.257,.19,.217,0,0,r*.36),ht(n,i.trim,r*.092,.053,-.011,.165,.096,.166,0,0,r*.48);for(let a=0;a<2;a++)Yt(n,i.dark,r*.045,-.136-a*.066,.157,.238-a*.039,.045,.084,0,r*.21,r*.13)}else s==="warden"?(ht(n,i.skin,r*.063,-.056,.01,.233,.18,.198,0,0,r*.18),ht(n,i.armor,r*.11,-.028,.03,.185,.16,.187,0,0,r*.36),Yt(n,i.trim,r*.093,-.105,.171,.231,.042,.026,0,0,r*.32),Yt(e,i.skin,0,-.15,.051,.232,.235,.145)):(ht(n,i.armor,r*.024,-.061,.022,o*.181,.124,.145,0,0,r*.27),Yt(n,i.trim,r*.032,-.087,.129,o*.22,.032,.043,0,0,r*.28));Nt(e,i.dark,0,-.16,0,o*.113,o*.082,.317),Yt(e,i.armor,0,-.146,.091,o*.17,.226,.071),Nt(e,i.trim,0,-.25,0,o*.093,o*.092,.035),ht(t,s==="arcanist"?i.skin:i.dark,0,-.02,0,o*.09,.081,.087),s!=="arcanist"&&Yt(t,i.armor,0,-.002,.056,o*.13,.071,.029)}function c2(n,e,t,i,s){Nt(n,i.cloth,0,-.206,0,i.boot*1.38,i.boot*1.03,.437,.93),ht(e,i.armor,0,-.02,.05,i.boot*1.15,.121,.118),Nt(e,i.dark,0,-.214,0,i.boot,i.boot*.84,.415,.96),s==="breaker"||s==="warden"?(Bt(e,s==="warden"?i.skin:i.armor,[[-.125,.02],[.125,.02],[.091,-.289],[0,-.334],[-.091,-.289]],.075,.068,0,-.045),Yt(e,i.trim,0,-.181,.151,.033,.234,.023)):(Yt(e,i.armor,0,-.184,.083,.1,.249,.049),Nt(e,i.trim,0,-.097,0,i.boot*1.05,i.boot*1.05,.023)),ht(t,i.dark,0,-.027,.084,i.boot*1.14,.096,.207),Yt(t,i.dark,0,-.078,.057,i.boot*1.98,.055,.306),ht(t,i.armor,0,-.036,.188,i.boot*1.02,.06,.103)}var Nr=[0,.898,-.128],Bm={ranger(n,e){let t=[[0,.07,.065],[0,.26,.108],[0,.52,.015],[0,.742,-.203],[0,.82,-.198],Nr];Nt(n,e.dark,0,0,.037,.059,.059,.244);for(let i of[-1,1]){for(let s=1;s<t.length;s++){let r=t[s-1],o=t[s];ut(n,s%2?e.trim:e.armor,[r[0],r[1]*i,r[2]],[o[0],o[1]*i,o[2]],.066-s*.008,.058-s*.008)}ht(n,e.light,0,i*Nr[1],Nr[2],.038,.037,.042)}},shade(n,e){Nt(n,e.dark,0,-.013,0,.041,.041,.237),ht(n,e.accent,0,-.15,0,.05,.055,.046),ut(n,e.trim,[-.117,.095,0],[.108,.16,0],.026,.022),Bt(n,16766417,[[-.079,.12],[.088,.127],[.141,.387],[.019,.738],[-.029,.452],[-.088,.351]],-.031,.063),Bt(n,e.armor,[[-.044,.157],[.06,.157],[.106,.395],[.019,.663],[.004,.399]],.032,.013)},warden(n,e){ut(n,e.shade,[0,-.219,0],[0,.624,0],.062,.046),ht(n,e.trim,0,-.213,0,.073,.081,.073),Nt(n,e.dark,0,-.049,0,.07,.07,.248),Nt(n,e.trim,0,.451,0,.105,.075,.083),Nt(n,e.skin,0,.584,0,.135,.139,.27,1,8);for(let t=0;t<4;t++){let i=t*Math.PI/2;Yt(n,e.armor,Math.sin(i)*.113,.589,Math.cos(i)*.113,.145,.225,.115,0,i)}ht(n,e.trim,0,.735,0,.109,.078,.109)}};function h2(n,e){let t=[[-.347,.62],[-.253,.728],[.253,.728],[.347,.62],[.32,-.504],[0,-.744],[-.32,-.504]];Bt(n,e.trim,t,.039,.09),Bt(n,e.armor,t.map(([i,s])=>[i*.87,s*.91]),.127,.034),Bt(n,e.cloth,[[-.271,.49],[-.269,-.46],[0,-.655],[.268,-.46],[.268,.49],[0,.592]],.156,.021),xs(n,e,0,.196,.176,.187),Yt(n,e.trim,0,-.244,.184,.061,.462,.018);for(let i of[-1,1]){ut(n,e.skin,[0,-.106,.192],[i*.235,.056,.192],.019,.021);for(let s of[-.454,.47])ht(n,e.skin,i*.268,s,.165,.042,.048,.034)}Yt(n,e.shade,0,0,-.011,.27,.142,.106)}function zm(n,e,t){if(Bm[t]){Bm[t](n,e);return}if(t==="arcanist"){ut(n,e.dark,[0,-.88,0],[0,.975,0],.043,.052),ut(n,e.armor,[0,-.82,.016],[0,.9,.016],.025,.03);for(let l of[-.86,-.42,.15,.9])Nt(n,e.trim,0,l,0,.062,.054,.066);sd(n,e.trim,0,1.145,0,.198,.022),sd(n,e.trim,0,1.145,0,.151,.015,0,Math.PI/2);for(let l of[-1,1])ut(n,e.trim,[l*.028,.888,0],[l*.158,1.173,0],.031,.015);return}let i=t==="breaker",s=i?.316:.178,r=i?.208:.16;Nt(n,e.dark,0,i?-.145:-.029,0,i?.064:.043,i?.058:.045,i?.61:.34);for(let l=0;l<(i?8:4);l++)Nt(n,l%2?e.cloth:e.accent,0,.093-l*.068,0,i?.067:.049,i?.067:.049,.028);ht(n,e.trim,0,i?-.456:-.208,0,.063,.069,.059);for(let l of[-1,1])ut(n,e.trim,[0,r,0],[l*s,r+(i?.113:-.053),0],i?.066:.041,.025);let o=i?[[-.153,r],[.153,r],[.239,.39],[.215,1.56],[0,1.83],[-.215,1.56],[-.239,.39]]:[[-.051,r],[.054,r],[.046,.75],[.003,1.205],[-.134,1.45],[-.099,1.154],[-.066,.75]],a=i?[[-.111,r],[.111,r],[.165,.4],[.148,1.526],[0,1.76],[-.148,1.526],[-.165,.4]]:[[-.039,r],[.053,r],[.044,.75],[.001,1.197],[-.131,1.441],[-.056,1.172],[-.032,.75]];Bt(n,i?16765332:14483455,o,i?-.059:-.025,i?.118:.05);for(let l of[-1,1]){let c=i?.06:.026;if(Bt(n,i?5650241:3434371,a,l*c+(l<0?-.006:0),.006),i){let h=[[-.023,.45],[.019,.45],[.011,1.536],[0,1.622],[-.012,1.536]];Bt(n,e.accent,h,l*(c+.007),.008);for(let d of[.54,.67,.8])xs(n,e,0,d,l*(c+.016),.042)}}}function Ze(n,e,t,{dip:i=0,lean:s=0,turn:r=0,tilt:o=0,step:a=0,offhand:l=null}={}){return{grip:n,free:e,blade:t,dip:i,lean:s,turn:r,tilt:o,step:a,offhand:l}}var Gm={duelist:Ze([.46,.19,.31],[-.45,.3,.08],[1.17,.69,-.13]),breaker:Ze([.395,.43,.27],null,[1.32,1.07,.12],{dip:.032,turn:.11}),arcanist:Ze([.46,.26,.2],[-.36,.27,.18],[.58,1.4,0]),ranger:Ze([.43,.25,.29],[-.39,.27,.17],[.45,1.39,-.32],{turn:.15}),shade:Ze([.42,.25,.29],[-.43,.3,.27],[1.54,-.98,.1],{dip:.09,lean:.19,turn:-.12,offhand:[-1.57,-.94,-.14]}),warden:Ze([.5,.26,.17],[-.43,.29,.36],[.52,1.13,-.18],{dip:.035,turn:-.12,offhand:[-.24,1.41,-.08]})},_l={duelist:{fire:[Ze([.55,.44,-.14],[-.44,.46,.35],[1.92,.38,.16],{turn:.39,tilt:-.09}),Ze([.21,.51,.63],[-.53,.4,-.17],[.01,.16,.12],{lean:.21,turn:-.14,step:.35}),Ze([-.16,.34,.45],[-.51,.25,-.18],[-1.74,.02,.14],{lean:.19,turn:-.51,step:.4})],slash:[Ze([.21,.59,.41],[-.19,.62,.47],[-1.24,.57,.22],{dip:.13,lean:.17,turn:-.25}),Ze([.25,.64,.59],[-.49,.44,.07],[-.02,.32,.34],{lean:.15,step:.3}),Ze([.57,.7,.23],[-.44,.34,-.13],[1.52,.62,.2],{turn:.31,tilt:-.12,step:.26})],spell:[Ze([.43,.36,-.2],[-.25,.53,.47],[.08,.15,-.27],{dip:.13,turn:.4,step:-.16}),Ze([.29,.46,.73],[-.46,.51,-.25],[0,-.045,-.15],{dip:.12,lean:.39,turn:-.14,step:.7}),Ze([.25,.41,.62],[-.45,.4,-.2],[0,-.11,-.1],{dip:.13,lean:.29,turn:-.12,step:.66})]},breaker:{fire:[Ze([.57,.33,-.16],null,[1.97,.17,.3],{dip:.16,turn:.56,tilt:-.08}),Ze([.23,.32,.6],null,[.025,.075,.26],{dip:.095,lean:.24,turn:-.15,step:.42}),Ze([-.22,.36,.44],null,[-1.75,.09,.22],{dip:.12,lean:.24,turn:-.5,step:.39})],slash:[Ze([.27,.91,.12],null,[.1,Math.PI-.85,.03],{dip:.04,lean:-.21,turn:.18,step:-.15}),Ze([.17,.56,.61],null,[-.12,-.24,.1],{dip:.22,lean:.37,turn:-.08,step:.51}),Ze([.13,.27,.61],null,[-.24,-.17,.12],{dip:.22,lean:.32,turn:-.12,step:.53})],spell:[Ze([.22,1.03,-.04],null,[0,Math.PI-.23,-.02],{lean:-.26,turn:.02,step:-.13}),Ze([.19,.44,.61],null,[0,-.15,.11],{dip:.18,lean:.45,turn:.02,step:.58}),Ze([.2,.21,.57],null,[0,-.155,.11],{dip:.23,lean:.29,turn:.02,step:.58})]},arcanist:{fire:[Ze([.42,.29,.03],[-.19,.56,.37],[.2,1.27,0],{dip:.03,turn:.16}),Ze([.3,.37,.58],[-.21,.57,.62],[0,.59,.16],{lean:.17,turn:-.09,step:.23}),Ze([.35,.26,.45],[-.27,.56,.43],[.14,.79,.11],{lean:.085,turn:-.14,step:.13})],slash:[Ze([.32,.42,.38],[-.22,.52,.48],[-1.6,1.08,.35],{dip:.11,lean:.13}),Ze([.34,.53,.45],[-.38,.62,.52],[-1.59,.52,.39],{dip:.16,lean:.23,step:.18}),Ze([.39,.38,.39],[-.33,.48,.41],[-1.34,.92,.32],{dip:.12,lean:.17,step:.14})],spell:[Ze([.37,.91,.15],[-.38,.87,.27],[0,1.43,.04],{lean:-.13,tilt:-.07}),Ze([.39,.43,.53],[-.49,.57,.61],[-.09,.45,.13],{dip:.16,lean:.27,turn:-.07,step:.34}),Ze([.44,.25,.47],[-.55,.43,.37],[.11,.69,.08],{dip:.19,lean:.22,tilt:.08,step:.24})]},ranger:{fire:[Ze([.21,.48,.65],[.08,.54,.08],[-.09,1.49,-.15],{turn:-.09,step:.15}),Ze([.21,.5,.69],[.07,.535,.03],[-.08,1.53,-.13],{turn:-.07,step:.16}),Ze([.22,.47,.66],[-.04,.53,-.16],[-.11,1.57,-.21],{turn:-.12,step:.12})],slash:[Ze([.25,.42,.57],[.09,.49,.09],[-.12,1.43,-.58],{dip:.18,lean:-.29,step:-.48}),Ze([.22,.43,.66],[.05,.51,.04],[-.11,1.48,-.81],{lean:-.32,turn:-.13,tilt:.17,step:-.73}),Ze([.25,.41,.58],[-.15,.57,-.08],[-.1,1.61,-.56],{dip:.16,lean:-.16,tilt:.09,step:-.55})],spell:[Ze([.21,.61,.7],[.16,.654,-.125],[-.09,1.47,-.03],{turn:-.08,lean:.08,step:.31}),Ze([.21,.55,.72],[.16,.608,-.15],[-.07,1.53,-.01],{turn:-.07,lean:.1,step:.4}),Ze([.23,.66,.6],[-.07,.72,-.24],[.12,1.79,.14],{turn:-.22,lean:-.19,step:.53})]},shade:{fire:[Ze([.48,.29,-.04],[-.29,.48,.48],[1.55,.13,.3],{dip:.14,turn:.33,offhand:[-1.47,-.52,.29]}),Ze([.14,.49,.66],[-.39,.29,.36],[-.35,-.12,.3],{dip:.09,lean:.34,turn:-.18,step:.31,offhand:[-1.61,-.37,-.05]}),Ze([-.17,.34,.49],[-.28,.46,.54],[-1.53,-.41,.1],{dip:.1,lean:.27,turn:-.43,step:.37,offhand:[.03,.29,-.36]})],slash:[Ze([.43,.26,.11],[-.4,.28,.34],[1.89,-.41,.13],{dip:.28,lean:.36,turn:.29,step:-.36,offhand:[-1.29,-.41,.16]}),Ze([.54,.25,.04],[-.52,.27,.15],[2.08,-.08,.16],{dip:.28,lean:.7,turn:.04,step:.75,offhand:[-2.05,.02,.22]}),Ze([.39,.28,.47],[-.4,.19,.08],[1.11,-.54,-.12],{dip:.23,lean:.41,turn:-.26,step:.59,offhand:[-2.02,-.26,.17]})],spell:[Ze([.33,.63,-.06],[-.15,.45,.54],[-.18,.08,-.15],{dip:.2,lean:.09,turn:.42,step:-.34,offhand:[-.65,-.41,-.16]}),Ze([.19,.52,.76],[-.2,.46,.62],[.02,-.075,-.13],{dip:.14,lean:.5,turn:-.12,step:.68,offhand:[-.17,-.11,-.1]}),Ze([.22,.38,.64],[-.36,.31,.45],[.13,-.58,-.14],{dip:.19,lean:.43,turn:-.23,step:.64,offhand:[-.71,-.57,.14]})]},warden:{fire:[Ze([.48,.59,-.12],[-.37,.29,.46],[1.55,.69,-.12],{dip:.09,turn:.43,offhand:[-.16,1.54,-.09]}),Ze([.29,.52,.66],[-.43,.31,.38],[.02,.35,-.23],{dip:.11,lean:.26,turn:-.08,step:.38,offhand:[-.37,1.47,.14]}),Ze([-.15,.3,.48],[-.44,.31,.39],[-1.38,.16,.08],{dip:.1,lean:.22,turn:-.41,step:.38,offhand:[.11,1.51,.16]})],slash:[Ze([.5,.29,.06],[-.17,.45,.56],[.57,1.37,-.18],{dip:.16,lean:.13,turn:-.12,step:-.12,offhand:[.13,1.6,.04]}),Ze([.5,.29,.04],[-.16,.47,.61],[.58,1.38,-.19],{dip:.18,lean:.17,turn:-.12,step:-.12,offhand:[.13,1.59,.02]}),Ze([.5,.29,.04],[-.17,.43,.58],[.56,1.36,-.18],{dip:.18,lean:.17,turn:-.12,step:-.12,offhand:[.13,1.59,.02]})],spell:[Ze([.51,.34,-.05],[-.43,.31,.43],[1.06,1.35,.02],{dip:.21,lean:.34,turn:.14,step:-.28,offhand:[-.35,1.41,-.31]}),Ze([.49,.38,.04],[-.18,.35,.7],[1.51,.97,.04],{dip:.18,lean:.49,turn:.12,step:.82,offhand:[-.12,1.82,-.17]}),Ze([.45,.42,.16],[-.18,.3,.65],[1.06,1.17,-.08],{dip:.15,lean:.35,turn:.1,step:.71,offhand:[-.1,1.73,-.15]})]}};function $s(n,e,t,i){for(let s of["dip","lean","turn","tilt","step"])n[s]=Om(e[s],t[s],i);for(let s of["grip","free","blade","offhand"])if(n[s])for(let r=0;r<3;r++)n[s][r]=Om(e[s][r],t[s][r],i)}function u2(n,e,t){let i=Gm[e],s=t.action,r=s&&_l[e][s.key];if(!r){let g=e==="breaker"?_l.breaker.spell[0]:_l[e].slash[0],x=Ur((t.guard??0)/.1);return $s(n,i,g,x*(e==="breaker"?.35:1)),x}let[o,a,l]=r,c=Math.max(0,s.wind),h=Math.max(0,c-2),d=Math.max(1,s.recovery),u=Math.min(5,Math.max(1,d*.45)),f=s.age;if((e==="duelist"||e==="warden")&&s.key==="slash"){let g=f<c?fi(f/2):1-fi((f-c)/d);return $s(n,i,o,g),g}return f<h?$s(n,i,o,fi(f/Math.max(1,h*.78))):f<c?$s(n,o,a,fi((f-h)/(c-h))):f<c+u?$s(n,a,l,fi((f-c)/u)):$s(n,l,i,fi((f-c-u)/Math.max(1,d-u))),f<c+u?1:1-fi((f-c-u)/Math.max(1,d-u))}function id(n,e,t,i,s){n.position.copy(e),s.subVectors(t,e),n.scale.y=s.length()/i,n.quaternion.setFromUnitVectors(r2,s.normalize())}function Hm(n,e,t){Object.hasOwn(km,e)||(e="duelist");let i=km[e],s=(Number(t)||0)*2.07,r=nd(n),o=nd(r),a=[],l=new kn({vertexColors:!0,roughness:.67,metalness:.06}),c=e==="arcanist"?new kn({vertexColors:!0,emissive:13735679,emissiveIntensity:.42,roughness:.28}):null;function h(te,N,G,P,ce=l){let fe=nd(te,N,G,P);return fe.pieces=[],a.push({part:fe,material:ce}),fe}let d=h(o,0,1.012,0),u=h(d,0,.02,0),f=h(u,0,.727,.035);Nt(d,i.dark,0,0,0,i.hips*1.28,i.hips*1.28,.202,.82),o2(u,i,e),a2(f,i,e);let g=[-1,1].map(te=>{let N=h(u),G=h(u),P=h(u);return l2(N,G,P,i,e,te),{side:te,upper:N,lower:G,hand:P}}),x=[-1,1].map(te=>{let N=h(d,te*i.hips,-.038,0),G=h(N,0,-.44,0),P=h(G,0,-.43,0);return c2(N,G,P,i,e),{side:te,upper:N,lower:G,boot:P}}),p=[],m;if(e==="ranger"&&(m=h(f,.08,.303,-.179),ht(m,i.trim,0,0,0,.09,.074,.076),ut(m,i.hair,[.01,0,0],[.067,-.1,-.146],.082,.093,8),ut(m,i.hair,[.067,-.1,-.146],[.19,-.252,-.213],.095,.079,8),ut(m,i.hair,[.19,-.252,-.213],[.245,-.475,-.223],.078,.009,8),ut(m,15038008,[.077,-.095,-.077],[.207,-.296,-.154],.03,.008)),e==="duelist"){let te=h(u,-.146,.656,-.163),N=h(te,.025,-.434,.016);Bt(te,i.accent,[[-.105,.03],[.117,.019],[.138,-.23],[.106,-.465],[-.09,-.448]],-.015,.035),Bt(N,i.accent,[[-.118,.03],[.096,.025],[.132,-.26],[.064,-.46],[-.014,-.325],[-.071,-.41]],-.016,.03),ut(te,i.light,[.077,0,.027],[.108,-.442,.025],.012,.01),ut(N,i.light,[.065,0,.027],[.099,-.272,.024],.011,.008),p.push(te,N)}else{let te=e==="arcanist";for(let N of[-1,1]){let G=h(d,N*i.hips*1.02,.068,te?-.144:.114),P=te?.755:e==="shade"?.48:e==="ranger"?.349:.412;Bt(G,i.armor,[[-.13,0],[.137,0],[.162,-P*.72],[.089,-P],[-.162,-P*.91]],-.039,.078);for(let ce of[-.046,.046])ut(G,i.trim,[.12,-.022,ce],[.139,-P*.71,ce],.015,.012),ut(G,i.trim,[.139,-P*.71,ce],[.087,-P+.019,ce],.012,.009);if(te)xs(G,i,0,-.61,-.06,.072);else for(let ce=1;ce<4;ce++)Yt(G,i.dark,0,-ce*.09,.046,.226,.028,.049);p.push(G)}}let v=h(u);v.rotation.order="YXZ",zm(v,i,e);let T;(e==="shade"||e==="warden")&&(T=h(u),T.rotation.order="YXZ",e==="shade"?zm(T,i,e):h2(T,i));let y,S,M,w,_,A=new B(0,0,1);if(e==="ranger"){M=new B,w=new B,_=new B,y=[-1,1].map(te=>{let N=h(v,Nr[0],te*Nr[1],Nr[2]);return ut(N,i.light,[0,0,0],[0,-1,0],.008,.008,4),N}),S=h(v),ut(S,i.trim,[0,0,0],[0,0,.915],.015,.012,5),ht(S,i.light,0,0,.915,.048,.034,.133);for(let te of[-1,1])Yt(S,i.accent,0,te*.026,.078,.012,.035,.118)}let R,L=e==="shade"?new St({vertexColors:!0,transparent:!0,depthWrite:!1}):null;if(L){R=h(r,0,0,0,L);for(let[te,N,G,P]of[[0,.8,3.6,.15],[-.3,.51,2.8,.12],[.31,1.19,2,.075]])ht(R,i.accent,te,N,-G*.5,P,P*.42,G*.53);R.visible=!1}let k,X;if(e==="arcanist"){k=h(v,0,1.145,0,c),ht(k,i.accent,0,0,0,.105,.177,.105),ht(k,i.light,0,.042,0,.068,.116,.073,.12,.52),X=h(v,0,1.145,0,c),sd(X,16243450,0,0,0,.268,.013);for(let[te,N]of[[.269,0],[0,.269],[-.269,0],[0,-.269]])ht(X,i.light,te,N,0,.043,.045,.019);X.visible=!1}for(let{part:te,material:N}of a){let G=new ft(Zs(te.pieces),N);G.castShadow=N===l,G.receiveShadow=N===l,te.add(G);for(let P of te.pieces)P.dispose();delete te.pieces}let U=Ze([0,0,0],e==="breaker"?null:[0,0,0],[0,0,0],{offhand:T?[0,0,0]:null}),H=new B,Z=new B,z=new B,Q=new B,K=new B,D,V,W,oe=-1/0;function Te(te,N,G=!0){let P=te.hp<=0;P?D??=N:D=void 0;let ce=P?fi((N-D)/.44):0,fe=Ur(Math.hypot(te.vx??0,te.vz??0)/4.5),Me=Ur((te.dash??0)/.16),Se=Ur((te.hit??0)/.18),ae=Ur((te.stun??0)/.25),se=te.height??0,le=Ur(se/.9),de=N*14.6+s,_e=u2(U,e,te);if(e==="duelist"){let E=te.stats?.parry??0;(N<oe||E<V||te.action||Me)&&(W=void 0),N>=oe&&E>V&&(W=N),V=E,oe=N;let b=N-(W??-1/0);if(!P&&!te.action&&!Me&&b<.22){let[,O,Y]=_l.duelist.slash;_e=1-fi((b-.06)/.16),b<.06?$s(U,O,Y,fi(b/.06)):$s(U,Y,Gm.duelist,1-_e)}}let me=fe*(1-_e*.73);r.position.set(te.x,se,te.z),r.rotation.y=te.action?.angle??te.angle,o.position.set(0,ce*.108,0),o.rotation.set(1.37*ce-Se*.14,0,-.34*ce),d.position.y=1.012+Math.sin(N*4.3+s)*.018+Math.abs(Math.sin(de))*me*.05-U.dip-Me*.125-ae*.06,u.rotation.set(U.lean+me*.19+Me*.4-Se*.21,U.turn-Math.sin(de)*me*.14,U.tilt+Se*.2+Math.cos(de)*me*.08),f.rotation.set(-me*.13-Me*.23-U.lean*.44,-U.turn*.65,-u.rotation.z*.48);for(let{side:E,upper:b,lower:O,boot:Y}of x){let ee=Math.sin(de)*E;b.rotation.set(-E*.16+ee*.75*me-E*(U.step*.59+Me*.53)-le*(E>0?.82:.29)-U.dip*1.4,E*.1,E*(.07+Math.abs(U.step)*.11)),O.rotation.x=.145+Math.max(0,-ee)*.72*me+Me*.34+le*(E>0?.53:.92)+U.dip*2.15,Y.rotation.x=-b.rotation.x*.78-O.rotation.x*.75}for(let[E,b]of p.entries()){let O=Math.sin(N*(7+me*4)+s-E*1.56);if(e==="duelist")b.rotation.set((E?-.13:1.06+me*.35+Me*.41)+O*(.14+me*.15),-U.turn*(E?.79:.57)+O*.14,(E?-.14:.33)+O*.15);else{let Y=E?1:-1;b.rotation.set((e==="arcanist"?.29:-.11)+me*.32+Me*.48+O*.08,-U.turn*.22,Y*(.17+le*.3)+O*.07)}}m&&(m.rotation.x=me*.55+Me*.61+le*.32+Math.sin(N*9)*.09,m.rotation.z=U.turn*.39+Math.cos(de)*(.06+me*.22));let[F,J,re]=U.blade,[I,ie,we]=U.grip;v.position.set(I,ie+Math.sin(de)*me*.047,we-Me*(1-_e)*.34),v.rotation.set(Math.PI/2-J-Me*(1-_e)*.48,F,re),Z.copy(Vm).applyQuaternion(v.quaternion);for(let{side:E,upper:b,lower:O,hand:Y}of g){K.set(E*i.width,.578,.007),E>0?Q.copy(v.position):U.free?(Q.fromArray(U.free),Q.z+=Math.sin(de)*me*.12-Me*(1-_e)*.36):Q.copy(v.position).addScaledVector(Z,-.274),Z.subVectors(Q,K);let ee=Z.length();Z.normalize();let ye=e==="breaker"?.397:.355,ve=e==="breaker"?.359:.323,pe=Math.max(1,ee/(ye+ve-.015)),xe=ye*pe,Re=ve*pe,Xe=Math.min(xe,(ee*ee+xe*xe-Re*Re)/(2*Math.max(ee,Math.abs(xe-Re)+.001)));if(H.set(E*.84,-.63,-.28),H.addScaledVector(Z,-H.dot(Z)).normalize(),z.copy(K).addScaledVector(Z,Xe).addScaledVector(H,Math.sqrt(Math.max(0,xe*xe-Xe*Xe))),id(b,K,z,.353,H),id(O,z,Q,.317,H),Y.position.copy(Q),Y.quaternion.copy(E>0||!U.free?v.quaternion:O.quaternion),E<0&&T){let[Le,Pe,Je]=U.offhand;T.position.copy(Q),T.rotation.set(Math.PI/2-Pe,Le,Je),Y.quaternion.copy(T.quaternion)}}if(y){let E=te.action,b=!P&&E&&_l.ranger[E.key]&&E.age<E.wind,O=E?fi((E.age-E.wind)/3):1;M.set(0,.027,Nr[2]-(1-O)*.09),b&&(Q.copy(g[0].hand.position).sub(v.position),S.quaternion.copy(v.quaternion).invert(),Q.applyQuaternion(S.quaternion),M.lerp(Q,fi(E.age/Math.max(1,E.wind*.53))));for(let Y of y)id(Y,Y.position,M,1,Z);S.visible=!!b,b&&(S.position.copy(M),w.subVectors(_.set(0,.045,.109),M).normalize(),S.quaternion.setFromUnitVectors(A,w),S.scale.z=Math.max(1,M.length()/.75))}if(R){let E=te.action,b=E?.age-E?.wind;R.visible=G&&!P&&E?.key==="slash"&&b>=0&&b<8,R.visible&&(L.opacity=.6*(1-fi(b/8)),R.scale.set(1+b*.09,1,1))}if(k){let E=te.action?_e:0;k.rotation.y=N*(.8+E*2.3),k.scale.setScalar(1+E*.16+.055*Math.sin(N*6)),c.emissiveIntensity=.33+E*.53,X.visible=!P&&E>.06&&te.action?.key!=="fire",X.visible&&(X.rotation.set(N*.39,N*1.8,N*.87),X.scale.setScalar(.73+E*.47))}}function q(){r.removeFromParent();for(let{part:te}of a)for(let N of te.children)N.isMesh&&N.geometry.dispose();l.dispose(),c?.dispose(),L?.dispose()}return{update:Te,dispose:q}}var f2={ranger:[3717745,16770714,2],shade:[13115737,16759429,2],warden:[4491484,16766327,1],duelist:[2348742,11534322,2],breaker:[16338206,16760643,1],arcanist:[11757823,16771505,0],prism:[12026879,16768902,0],forge:[16730395,16759362,1],flock:[1308090,13762553,2]};function Wm(n){let e=[],t=[];function i(l,c,h,d){for(let u of[l,c,h])e.push(...u),t.push(d)}function s(l,c,h,d,u,f=0){let g=[l-c,0,h],x=[l+c,0,h],p=[l+c+f,0,d],m=[l-c+f,0,d];i(g,x,p,u),i(g,p,m,u)}let r=2*Math.PI;for(let l=0;l<120;l++){let c=l*r/120;s(c,.027,.925,.933,0),s(c,.016,.984,1,1),s(c,.006,.87,l%5?.91:.97,1),l%5===0&&i([c-.086,0,.84],[c+.086,0,.84],[c,0,.66],2),l%10===0&&(s(c,.008,.23,.84,0,.52),s(c,-.008,.23,.84,0,-.52));let h=.52+.4*(l*73%127)/127,d=.3+l*19%37/37;i([c-.022,0,h],[c+.028,0,h+.04],[c+.014,d,h],3)}let o=new bt;o.setAttribute("position",new et(e,3)),o.setAttribute("tag",new et(t,1));let a=[0,1].map(()=>{let l=new rn({transparent:!0,depthWrite:!1,side:Ut,blending:ui,uniforms:{phase:{value:0},styleId:{value:0},ink:{value:new Fe},edge:{value:new Fe}},vertexShader:`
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
    }`});l.forceSinglePass=!0;let c=new ft(o,l);return c.frustumCulled=!1,c.visible=!1,n.add(c),c});return{start(l){let c=f2[l.kind];if(!c)return;let h=a[l.seat],d=h.material.uniforms;h.visible=!0,h.position.set(l.x,0,l.z);let u=l.type==="swing"?Math.min(l.r,3.35):l.kind==="forge"?4.65:3.4;h.scale.set(u,1,u),d.ink.value.setHex(c[0]),d.edge.value.setHex(c[1]),d.styleId.value=c[2],d.phase.value=0},update(l){for(let c of a)if(c.visible){let h=c.material.uniforms.phase;h.value+=l/.92,h.value>=1&&(c.visible=!1)}},reset(){for(let l of a)l.visible=!1}}}var yl=25.8,vl=14.4,Zh=Math.PI*2,rd=2436153,_s=4805216,Fr=1119004,od=9729610,Xm=6939366,qm=15890349;function Ym(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function d2(){let n=document.createElement("canvas");n.width=1536,n.height=864;let e=n.getContext("2d");e.scale(n.width/yl,n.height/vl),e.translate(yl/2,vl/2);let t=Ym(5219),i=(l,c,h,d,u)=>{e.fillStyle=l,e.fillRect(c,h,d,u)},s=(l,c,h)=>{e.strokeStyle=l,e.lineWidth=c,e.beginPath(),e.moveTo(...h[0]);for(let d=1;d<h.length;d++)e.lineTo(...h[d]);e.stroke()},r=(l,c,h,d,u=1)=>{e.save(),e.translate(l,c),e.scale(1,u);let f=e.createRadialGradient(0,0,0,0,0,h);f.addColorStop(0,d),f.addColorStop(1,"#00000000"),i(f,-h,-h,h*2,h*2),e.restore()};i("#202734",-13,-7.3,26,14.6),r(1,0,13,"#45536d47",.66),r(-10,-5,5.8,"#36a9b35c",.58),r(11.2,-4,5,"#a5327755",.9),r(-11.8,4.7,4.2,"#2b758b71",.57),r(8.2,7.8,6.7,"#9c40565f",.58);for(let l=0;l<240;l++){let c=t()*26-13,h=t()*14.5-7.25;r(c,h,.3+t()*2.2,l%4===0?"#7492a327":"#090e1927",.08+t()*.48)}for(let l=0;l<18500;l++){let c=t()*26-13,h=t()*14.5-7.25;i(l%3===0?"#bacbd718":"#080d171e",c,h,.011+t()*.061,.007+t()*.017)}for(let[l,c,h]of[[-10.3,-6.85,"#6ae8eb"],[9.7,-6.78,"#ee77ba"],[-12.2,2.1,"#88d7e2"],[11.5,4.9,"#de75aa"],[-6.8,6.7,"#6ae8eb"]]){r(l,c,2.9,h+"46",.62);for(let d=0;d<95;d++){let u=(t()-.65)*2.25,f=.12+Math.abs(u)*.63;e.globalAlpha=Math.pow(t(),3)*.43*(1-Math.min(.95,Math.abs(u)/1.5)),i(h,l+(t()-.5)*f*3.5,c+u,.03+t()*f,.008+t()*.032)}e.globalAlpha=1}for(let l of[-5.87,5.82]){s("#09111eae",.043,[[-13,l],[13,l]]),s("#73808b48",.015,[[-13,l+.04],[13,l+.04]]);for(let c of[-8.1,-2.69,2.72,8.16]){let h=Math.sign(l);s("#09111e8c",.035,[[c,l],[c,l+h*1.5]]),i("#5a657674",c+.13,l+h*.28,.052,.052)}}for(let l of[-11.55,11.55])s("#0b131fc2",.048,[[l,-5.86],[l,5.85]]),s("#62788350",.017,[[l+.045,-5.86],[l+.045,5.85]]);e.strokeStyle="#a58a5674",e.lineWidth=.04,e.strokeRect(-12.72,-7.01,25.44,14.02);for(let l of[-1,1]){for(let c of[-11,11]){let h=l*6.52;i("#131822",c-1.31,h-.23,2.62,.46),e.save(),e.beginPath(),e.rect(c-1.31,h-.23,2.62,.46),e.clip();for(let d=-4;d<=4;d++)s("#bb98598d",.125,[[c+d*.34-.14,h+.28],[c+d*.34+.14,h-.28]]);e.restore()}for(let c of[-2.8,0,2.8]){let h=l*12.16;s("#5f879486",.04,[[h-.19,c-.2],[h,c],[h-.19,c+.2]]),s("#5f879486",.04,[[h+.04,c-.2],[h+.23,c],[h+.04,c+.2]])}}e.save(),e.translate(0,-.24);let o=(l,c,h,d,u)=>{e.strokeStyle=d,e.lineWidth=u,e.beginPath(),e.arc(0,0,l,c,h),e.stroke()};o(3.57,0,Zh,"#649d9c73",.024),o(2.89,0,Zh,"#bb9f6b73",.029);for(let l=0;l<4;l++)o(3.36,.11,Math.PI/2-.11,"#c3a875dc",.048),o(3.44,.26,Math.PI/2-.26,"#7cb4ae96",.02),s("#a5b9aa9c",.043,[[-.19,-3.37],[0,-3.55],[.19,-3.37],[0,-3.19],[-.19,-3.37]]),s("#b29b7592",.026,[[0,-3.68],[0,-4.01],[-.23,-4.24],[0,-4.45],[.23,-4.24],[0,-4.01]]),e.rotate(Math.PI/2);for(let l=0;l<32;l++)s(l%4?"#aba47d73":"#dfbb83aa",.028,[[0,-3.23],[0,l%4?-3.1:-3.02]]),e.rotate(Zh/32);for(let l=0;l<4;l++)e.fillStyle="#417f801c",e.strokeStyle="#89bfada9",e.lineWidth=.037,e.beginPath(),e.moveTo(0,-.36),e.bezierCurveTo(-1.43,-.84,-1.16,-1.77,0,-2.63),e.bezierCurveTo(1.16,-1.77,1.43,-.84,0,-.36),e.fill(),e.stroke(),s("#c8aa76ac",.028,[[0,-.64],[.27,-1.37],[0,-2.18],[-.27,-1.37],[0,-.64]]),e.rotate(Math.PI/2);o(.32,0,Zh,"#bda272be",.032),e.restore();let a=new wr(n);return a.colorSpace=Sn,a.anisotropy=4,a}function Js(){let n=[];function e(t,i,s,r,o,a=0,l=0,c=!0){let h=t.index?t.toNonIndexed():t;h!==t&&t.dispose(),h.rotateZ(l).rotateY(a).translate(s,r,o);let d=h.getAttribute("normal"),u=new Float32Array(d.count*3),f=new Fe(i);for(let g=0;g<d.count;g++){let x=c?.52+.48*Math.max(0,d.getY(g))+.2*Math.max(0,d.getZ(g)):1;u[g*3]=f.r*x,u[g*3+1]=f.g*x,u[g*3+2]=f.b*x}h.setAttribute("color",new Ot(u,3)),h.deleteAttribute("uv"),h.deleteAttribute("normal"),n.push(h)}return{add:e,box:(t,i,s,r,o,a,l,c=0,h=0)=>e(new Fn(r,o,a),l,t,i,s,c,h),cylinder:(t,i,s,r,o,a,l,c=8)=>e(new An(r,o,a,c),l,t,i,s,Math.PI/c),finish(){let t=Zs(n);for(let i of n)i.dispose();return t}}}function p2(n,e){let t=Ym(611),i=[3285307,2110535,2504014,3746119,1585982],s=[16489393,9100516,15384485,8303568,11045841],r=new Fe;function o(a,l,c,h,d,u,f){let x=c- -18,p=i[u%i.length];n.box(a,-18+x/2,l,h,x,d,p),n.box(a,c+.04,l,h+.1,.14,d+.1,f?2698566:3356751),n.box(a+h*.17,c+.22,l-d*.12,h*.47,.32,d*.54,p),n.box(a-h*.43,c-x/2,l+d/2+.015,.07,x,.055,3617863),u%4===0&&(n.box(a-h*.19,c+.6,l-d*.1,.053,1.25,.055,5720936),e.box(a-h*.19,c+1.21,l-d*.1,.1,.13,.09,14772634));let m=Math.max(2,Math.floor(h/.39)),v=Math.min(10,Math.floor(x/.46));for(let T=0;T<v;T++){let y=c-.27-T*.43;for(let S=0;S<m;S++){if(t()>(f?.51:.64))continue;let M=a+h*((S+.5)/m-.5);r.set(s[Math.floor(t()*s.length)]).multiplyScalar(f?.24+t()*.36:.36+t()*.54);let w=new sn(.08+t()*.11,.063+t()*.073);e.add(w,r,M,y,l+d/2+.017,0,0,!1)}}if(!f&&u%3===1){let T=u%2?7007713:16414904;n.box(a+h*.29,c-.64,l+d/2+.06,.25,.94,.12,4469837);for(let y=0;y<4;y++)e.box(a+h*.29,c-.31-y*.19,l+d/2+.131,.16,.062,.03,T)}if(!f&&u%5===2){let T=u%2?5821914:16082594;e.box(a,c-.13,l+d/2+.08,h*.83,.035,.026,T),e.box(a,c-.24,l+d/2+.08,h*.54,.019,.022,T)}}for(let a=0;a<3;a++)for(let l=0;l<16;l++){let c=-12.1-a*4.7-t()*1.6,h=(l-7.5)*2.43+(t()-.5)*1.1,d=-8.02-a*1.05+(t()-.5)*2,u=((c+.55)*.826-d)/.563;o(h,c,u,1.14+t()*.94,1.1+t()*.95,l+a*16,a>0)}for(let a of[-1,1])for(let l=0;l<9;l++){let c=a*(14.62+t()*1),h=-9.1+l*2.35;o(c,h,-1.3-t()*4,1.62+t(),1.4+t(),l+61,!1)}for(let a=0;a<15;a++){let l=8.42+t()*1.26;o((a-7)*2.67,l,-.12-t()*2.56,1.18+t()*1.2,1.28+t()*.8,a+73,!1)}}function m2(n,e,t){n.box(0,-.9,0,yl+.4,1.74,vl+.36,2433846),n.box(0,-.24,0,yl+.58,.23,vl+.54,_s);for(let i of[-1,1]){let s=i*7.31,r=i<0?.68:.43,o=i<0?Xm:qm;n.box(0,.043,s,26.03,.13,.23,Fr),n.box(0,r,s,26.05,.086,.13,od),n.box(0,r*.51,s,26.05,.055,.084,1843244);for(let d=-8;d<=8;d++){let u=d*1.59;n.box(u,r*.49,s,.078,r,.089,_s),n.box(u+.33,r+.011,s,.31,.072,.141,Fr),d%2===0&&(e.box(u,-.078,s+i*.181,.91,.026,.045,o),e.box(u,.078,s-i*.16,.48,.017,.039,o))}let a=i*13.02;n.box(a,.42,0,.14,.09,14.68,od),n.box(a,.07,0,.23,.16,14.68,Fr);for(let d=-4;d<=4;d++){let u=d*1.61;n.box(a,.23,u,.092,.48,.072,_s),n.box(a,.425,u+.31,.15,.078,.31,Fr),e.box(a-i*.16,.075,u,.04,.024,.49,o)}let l=i*11.94,c=-7.51,h=i<0?1.47:1.24;n.box(l,.01,c,.57,.31,.47,rd),n.box(l,h*.87,c,.066,h*1.76,.066,_s),n.box(l,h*1.27,c,1.1,.049,.061,_s),n.box(l,h*1.58,c,.51,.038,.043,_s),t.box(l,h*1.79,c,.115,.15,.115,i<0?qm:Xm);for(let d of[-1,1])n.box(l+d*.43,h*.55,c,.037,h*1.26,.041,_s,0,d*.44);for(let d=0;d<3;d++){let u=-6.9+d*.36,f=i*(8.73+d*.08);n.box(f,.14,u,2.14,.23,.21,rd),n.box(f,.259,u,2.04,.024,.146,_s);for(let g=-1;g<=1;g++)n.box(f+g*.71,.145,u,.053,.28,.24,Fr)}}}function g2(){let n=Js(),e=Js(),t=Js(),i=Js(),s=Js();n.cylinder(0,.079,0,.88,1,.15,Fr),n.cylinder(0,.158,0,.87,.87,.055,od),n.cylinder(0,.184,0,.77,.79,.068,rd),e.cylinder(0,.615,0,.59,.71,.85,3420479),e.cylinder(0,1.079,0,.76,.63,.197,_s),e.cylinder(0,1.202,0,.7,.77,.095,2565688),e.cylinder(0,1.238,0,.46,.46,.035,1712177),t.cylinder(0,1.265,0,.38,.38,.024,4357766),t.add(new En(.29).scale(.83,1.22,.83),9564650,0,1.49,0,.37);let r=[[-.15,.98],[-.045,.83],[-.09,.65],[.12,.49],[.032,.36]];for(let o=0;o<4;o++){let a=o*Math.PI/2,l=Math.sin(a),c=Math.cos(a);e.box(l*.639,.62,c*.639,.157,.78,.115,Fr,a),t.box(l*.713,.63,c*.713,.041,.46,.024,5556691,a),t.box(l*.551,1.219,c*.551,.28,.052,.043,11298909,a);for(let h=1;h<r.length;h++){let[d,u]=r[h-1],[f,g]=r[h],x=f-d,p=g-u,m=(d+f)*.5+.25,v=(u+g)*.5,T=.58+(1.08-v)*.13;i.box(T*l+m*c,v,T*c-m*l,.058,Math.hypot(x,p)+.065,.07,16098475,a,Math.atan2(-x,p))}}for(let o=0;o<9;o++){let a=o*2.399,l=.11+o*.078;s.add(new ci(.28,0).scale(1.42,.7+o*.027,.73),o%3?3617602:5656673,Math.cos(a)*l,.22+o%4*.035,Math.sin(a)*l,a,.33)}return[n.finish(),e.finish(),t.finish(),i.finish(),s.finish()]}function Zm(n,e){let t=new pt;t.name="Night roof",n.add(t);let i=new St({vertexColors:!0,toneMapped:!1}),s=i.clone(),r=d2(),o=new St({map:r,toneMapped:!1}),a=new St({color:2104630,toneMapped:!1}),l=new Set;function c(T,y,S=i){l.add(y);let M=new ft(y,S);return T.add(M),M}let h=c(t,new sn(yl,vl),o);h.rotation.x=-Math.PI/2;let d=c(t,new sn(96,96),a);d.position.y=-17.91,d.rotation.x=-Math.PI/2;let u=Js(),f=Js(),g=Js();p2(u,f),m2(u,f,g),c(t,u.finish()),c(t,f.finish()),c(t,g.finish(),s);let x=g2(),p=[],m=i.clone();function v(T,y){for(s.color.setScalar(.49+.51*(.5+.5*Math.sin(T*3.7))),m.color.setScalar(.76+.24*Math.sin(T*2.8)**2);p.length<y.length;){let S=new pt;t.add(S),c(S,x[0]);let M=c(S,x[1]),w=c(S,x[2],m),_=c(S,x[3]),A=c(S,x[4]);p.push({group:S,shell:M,energy:w,fractures:_,debris:A})}for(let S=0;S<p.length;S++){let M=p[S],w=y[S];M.group.visible=!!w,w&&(M.group.position.set(w.x,0,w.z),M.group.scale.setScalar(w.r),M.shell.visible=M.energy.visible=w.hp>0,M.fractures.visible=w.hp>0&&w.hp<(w.maxHp||1)*.68,M.debris.visible=w.hp<=0)}}return v(0,e),{update:v,dispose(){t.removeFromParent();for(let T of new Set([...l,...x]))T.dispose();for(let T of[i,m,o,a,s])T.dispose();r.dispose()}}}var $h=64,x2=1,Ni=Math.PI*2,$m={arrow:{r:.29,length:2.9,width:.095,ink:1543492,edge:7798704,light:16771738},ray:{r:.3,length:3.4,width:.17,ink:7812052,edge:14721279,light:16768907},slug:{r:.52,length:2.35,width:.27,ink:12987428,edge:16740670,light:16769428},feather:{r:.24,length:2.85,width:.15,ink:30811,edge:5373889,light:15728606}};function Kh(n){let e=[],t=[],i=new Fe;function s(a,l,c,h){i.setHex(h);for(let d of[a,l,c])e.push(...d),t.push(i.r,i.g,i.b)}function r(a,l,c,h,d){s(a,l,c,d),s(a,c,h,d)}n(s,r);let o=new bt;return o.setAttribute("position",new et(e,3)),o.setAttribute("color",new et(t,3)),o}function Ks(n,e,t,i=0){return Array.from({length:n},(s,r)=>{let o=r/n*Ni+i;return[Math.cos(o)*e,Math.sin(o)*e,t]})}function _2(){return Kh((n,e)=>{let t=Ks(5,.048,-.88),i=Ks(5,.048,.45);for(let s=0;s<5;s++){let r=(s+1)%5;e(t[s],t[r],i[r],i[s],s%2?16771246:13734464)}for(let s of[-1,1])n([0,0,1],[.22*s,0,.25],[0,.1,.37],16448987),n([0,0,1],[.22*s,0,.25],[0,-.1,.37],9235893),e([0,0,-.46],[.14*s,0,-.65],[.17*s,0,-.96],[0,0,-.8],3928747)})}function y2(){return Kh((n,e)=>{let t=[[.27,0,-.16],[.035,.24,-.14],[-.25,.03,-.17],[-.03,-.16,-.18]],i=[[.19,0,-.53],[.015,.14,-.51],[-.19,0,-.52],[0,-.1,-.56]],s=[15975423,10705654,4661633,7880916],r=[.035,.065,.98],o=[-.035,-.035,-.91];for(let a=0;a<4;a++){let l=(a+1)%4;n(t[a],t[l],r,s[a]),e(i[a],i[l],t[l],t[a],[16765794,14195772,6765143,12481837][a]),n(i[a],i[l],o,s[(a+2)%4])}n([.035,.243,-.14],[.1,.151,-.03],[.037,.081,.88],16777180);for(let a of[-1,1])n([a*.13,.08,-.42],[a*.42,.11,-.65],[a*.23,.03,-.09],16765021),n([a*.13,.08,-.42],[a*.42,.11,-.65],[a*.16,-.11,-.37],6827670)})}function v2(){return Kh((n,e)=>{let i=[Ks(8,.24,-.62,Ni/16),Ks(8,.37,-.42,Ni/16),Ks(8,.43,-.1,Ni/16),Ks(8,.39,.18,Ni/16),Ks(8,.31,.55,Ni/16),Ks(8,.19,.61,Ni/16)],s=[16755555,16770474,16748367,12993316,10037287,6101795,7609891,15289896];for(let r=0;r<8;r++){let o=(r+1)%8,a=s[r],l=[a,r<3?9316646:5839651,a,r<3?8201243:5314594,a];for(let h=0;h<i.length-1;h++)e(i[h][r],i[h][o],i[h+1][o],i[h+1][r],l[h]);n(i[0][r],i[0][o],[0,0,-.65],16741428),n(i[5][r],i[5][o],[0,0,.68],r<4?16774332:16760909);let c=i[3][r];n([c[0],c[1],-.18],[c[0]*.74,c[1]*.74,.48],[c[0]*1.12,c[1]*1.12,.19],16738103)}})}function M2(){return Kh((n,e)=>{function i(s,r,o){let a=Math.sin(Math.PI*s);return[.47*a-.32*s-r*a,o*a,.71-s*1.49]}for(let s=0;s<16;s++){let r=s/16,o=(s+1)/16,a=i(r,0,.015),l=i(o,0,.015),c=i(r,.13,.08),h=i(o,.13,.08),d=i(r,.29,-.025),u=i(o,.29,-.025),f=i(r,.34,-.018),g=i(o,.34,-.018);e(a,l,h,c,s<7?13041627:7597744),e(c,h,u,d,s%4===2?1549172:492384),e(d,u,g,f,1195832),e(f,g,l,a,1469268),(s===5||s===8||s===11)&&n(i(r,.12,.085),i(o,.29,-.023),i(r,.29,-.023),6806438)}})}var b2=`
  varying vec2 local;
  void main() {
    local = uv * 2.0 - 1.0;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`,S2=`
  varying vec2 local;
  void main() {
    float shade = 1.0 - smoothstep(.12, 1.0, length(local));
    gl_FragColor = vec4(.013, .006, .025, .58 * shade * shade);
    #include <colorspace_fragment>
  }
`,w2=`
  attribute vec4 ink;
  varying vec4 paint;
  void main() {
    paint = ink;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,T2=`
  varying vec4 paint;
  void main() {
    gl_FragColor = paint;
    #include <colorspace_fragment>
  }
`;function Jm(n,e,t,i,s=$i){let r=new Float32Array(t*12),o=new Float32Array(t*16),a=new Uint16Array(t*6);for(let R=0;R<t;R++){let L=R*4;a.set([L,L+1,L+2,L,L+2,L+3],R*6)}let l=new bt;l.setIndex(new Ot(a,1));let c=new Ot(r,3).setUsage(Ui),h=new Ot(o,4).setUsage(Ui);l.setAttribute("position",c),l.setAttribute("ink",h),l.setDrawRange(0,0);let d=new rn({vertexShader:w2,fragmentShader:T2,side:Ut,blending:s,transparent:!0,depthWrite:!1,forceSinglePass:!0}),u=new ft(l,d);u.name=e,u.frustumCulled=!1,u.renderOrder=i,n.add(u);let f=0,g=0,x=0,p=0,m=1,v=0,T=0,y=1;function S(R,L,k,X,U){g=R,x=L,p=k,T=X,y=U,m=U,v=-X}function M(R,L,k,X,U,H){let Z=R*3,z=R*4;r[Z]=g+L*m+X*T,r[Z+1]=x+k,r[Z+2]=p+L*v+X*y,o[z]=U.r,o[z+1]=U.g,o[z+2]=U.b,o[z+3]=H}function w(R,L,k,X,U,H,Z,z,Q,K,D,V,W,oe,Te=oe){if(f>=t)return;let q=f++*4;M(q,R,L,k,W,oe),M(q+1,X,U,H,W,oe),M(q+2,Z,z,Q,W,Te),M(q+3,K,D,V,W,Te)}function _(){l.setDrawRange(0,f*6),c.clearUpdateRanges(),h.clearUpdateRanges(),f>0&&(c.addUpdateRange(0,f*12),h.addUpdateRange(0,f*16),c.needsUpdate=!0,h.needsUpdate=!0),u.visible=f>0,f=0}function A(){l.dispose(),d.dispose()}return{origin:S,quad:w,commit:_,dispose:A}}function Jh(n,e,t,i,s,r,o,a,l){let c=r*.24,h=.1,d=-.31,u=o*.16,f=l;for(let g=1;g<=e;g++){let x=g/e,p=r*(.24+.64*x)+Math.sin(x*4.5-t)*s*x,m=.1+Math.sin(x*5.1-t*.7)*s*x*.8+x*.06,v=-.31-x*i,T=o*((1-x)*Math.sin(Math.PI*x)+.13*(1-x)),y=l*(1-x)**.72;n.quad(c-u,h,d,c+u,h+u*.48,d,p+T,m+T*.48,v,p-T,m,v,a,f,y),c=p,h=m,d=v,u=T,f=y}}function ad(n,e,t,i,s,r,o,a){n.quad(e-s,t,i,e,t+.06*r,i+r,e+s,t,i,e,t-.06*r,i-r,o,a)}function A2(n,e,t,i,s,r,o,a){for(let l=0;l<r;l++){if(l%5===4)continue;let c=i+l/r*Ni,h=i+(l+.9)/r*Ni,d=Math.cos(c)*e,u=Math.sin(c)*e,f=Math.cos(h)*e,g=Math.sin(h)*e;n.quad(d,u,t+u*.34,d*s,u*s,t+u*.4,f*s,g*s,t+g*.4,f,g,t+g*.34,o,a)}}function Km(n){let e=new pt;e.name="Arena projectile trails",n.add(e);function t(S,M,w,_=0){let A=new ai(M,w,$h);return A.name=S,A.count=0,A.frustumCulled=!1,A.renderOrder=_,A.instanceMatrix.setUsage(Ui),e.add(A),A}let i=new St({vertexColors:!0,side:Ut}),s={arrow:t("Longbow arrow",_2(),i),ray:t("Crystal lance",y2(),i),slug:t("Copper piston",v2(),i),feather:t("Folded jade knife",M2(),i)},r=Object.values(s),o=new sn(2,2).rotateX(-Math.PI/2),a=new rn({vertexShader:b2,fragmentShader:S2,transparent:!0,depthWrite:!1}),l=t("Projectile ground shadows",o,a,2),c=Jm(e,"Swept projectile ribbons",$h*50,3),h=Jm(e,"Projectile shock rings and stars",$h*37,4,ui),d=new Dt,u=Object.fromEntries(Object.entries($m).map(([S,M])=>[S,{ink:new Fe(M.ink),edge:new Fe(M.edge),light:new Fe(M.light)}])),f=!0,g=!0,x=!0,p=!1;function m(S,M,w,_,A,R,L,k,X){d.position.set(M,w,_),d.rotation.set(0,A,R,"YXZ"),d.scale.set(L,k,X),d.updateMatrix(),S.setMatrixAt(S.count++,d.matrix)}function v(S,M){if(p)return;let w=Number.isFinite(M)?M:0;for(let _ of r)_.count=0;l.count=0;for(let _ of S?.shots??[]){if(l.count>=$h)break;let A=_.kind;if(!Object.hasOwn(s,A))continue;let{x:R,z:L,vx:k,vz:X}=_;if(!Number.isFinite(R)||!Number.isFinite(L)||!Number.isFinite(k)||!Number.isFinite(X))continue;let U=$m[A],H=u[A],Z=Number.isFinite(_.id)?_.id%997*.618:0,z=Math.atan2(k,X),Q=Math.sin(z),K=Math.cos(z),D=w*(A==="slug"?21:11)+Z,V=Number.isFinite(_.r)&&_.r>0?Math.min(1.65,Math.max(.7,_.r/U.r)):1,W=A==="feather"&&_.returning,oe=x2+Math.sin(D*.58)*.065,Te=A==="ray"?D*.2:Math.sin(D*.78)*(A==="feather"?.36:.12);m(s[A],R,oe,L,z,Te,V,V,V),m(l,R,.042,L,z,0,V*.53,1,V*(A==="ray"?.97:.76)),c.origin(R,oe,L,Q,K),h.origin(R,oe,L,Q,K);let q=U.length*(W?1.15:1)*(.91+.09*Math.cos(D));if(g){let ce=f?12:8;Jh(c,ce,D,q,.2,0,U.width*1.7,H.ink,.6),Jh(c,ce,D,q*.91,.2,0,U.width*.72,H.edge,.94),Jh(c,ce,D+.7,q*.79,.27,.52,U.width*.49,H.light,.68),(f||W)&&Jh(c,ce,D+2.3,q*.83,.29,-.29,U.width*.41,H.edge,.86)}if(!x)continue;let te=Math.pow(.5+.5*Math.sin(D*.81),6),N=A==="ray"?.78:.48,G=.65+te*.11;ad(h,.035,.2,N,.038+.075*te,.25+.26*te,H.light,G),ad(h,.035,.2,N,.18+.15*te,.047+.05*te,H.light,G);let P=f?13:6;for(let ce=0;ce<P;ce++){let fe=w*(.8+ce%4*.24)+ce*.373+Z,Me=fe-Math.floor(fe),Se=(ce%2?1:-1)*(.18+Me*.55)+.12*Math.sin(ce*9),ae=.12+Me*.34*Math.sin(ce*3.54),se=Math.sin(Math.PI*Me)*(W?.91:.65),le=(.018+ce%3*.014)*(1-Me*.51);ad(h,Se,ae,-.3-Me*q,le,le*(2+ce%5),ce%3?H.edge:H.light,se)}if(A==="slug"){let ce=D/Ni-Math.floor(D/Ni);A2(h,.46+ce*.49,.36-ce*.67,D*.1,.91,f?22:13,H.light,.78*(1-ce))}}for(let _ of r)_.instanceMatrix.needsUpdate=_.count>0;l.instanceMatrix.needsUpdate=l.count>0,c.commit(),h.commit()}function T(S){f=S.tier==="high",g=S.trails,x=S.particles}function y(){if(!p){p=!0,e.removeFromParent();for(let S of r)S.dispose(),S.geometry.dispose();i.dispose(),l.dispose(),o.dispose(),a.dispose(),c.dispose(),h.dispose(),e.clear()}}return{update:v,dispose:y,setQuality:T}}var jm={ember:{cloth:2236465,armor:3942711,shadow:1512993,hem:11813943,scarf:15878705,fold:10232350,edge:16754266,gold:16300395,skin:15644820,shade:12023136,hair:2170154,strand:4864844,iris:16755289,width:1.02},tide:{cloth:2437975,armor:3426151,shadow:1515326,hem:6389170,scarf:2677708,fold:2591382,edge:11075568,gold:12840439,skin:16768464,shade:13802396,hair:14937087,strand:11255263,iris:4361182,width:.9},gale:{cloth:2698283,armor:4474171,shadow:1777188,hem:8812878,scarf:14854712,fold:9856038,edge:16767612,gold:14202989,skin:13013869,shade:8410680,hair:2565408,strand:4865836,iris:14134869,width:1.13},prism:{cloth:2497349,armor:3876953,shadow:1642790,hem:13212741,scarf:6109566,fold:3613777,edge:16437361,gold:16499299,skin:7882025,shade:4926503,hair:1317954,strand:2899314,iris:16766293,width:.89},forge:{cloth:3420213,armor:12080686,shadow:2301731,hem:16751447,scarf:11350059,fold:7808545,edge:16740388,gold:16494708,skin:11891270,shade:9129010,hair:2890785,iris:15773285,width:1.27},flock:{cloth:2323812,armor:4764310,shadow:1391677,hem:8840636,scarf:2391154,fold:3055492,edge:10154442,gold:15580252,width:.91}},cd=new B(0,1,0),E2=new B(0,-1,0),Qm=new Fe,ys=ko.clamp,Ft=ko.lerp,Ml=n=>n*n*(3-2*n),Ho=new Map,ld=new B,wt=new B;function jh(n,e=0,t=0,i=0){let s=new pt;return s.position.set(e,t,i),n.add(s),s}function kr(n,e,t,i,s,r,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),o&&c.rotateX(o),a&&c.rotateY(a),l&&c.rotateZ(l),c.translate(i,s,r),Qm.setHex(t);let h=c.getAttribute("position"),d=new Float32Array(h.count*3);for(let u=0;u<h.count;u++)Qm.toArray(d,u*3);c.setAttribute("color",new Ot(d,3)),n.pieces.push(c)}function it(n,e,t,i,s,r,o,a,l=0){Ho.has("sphere")||Ho.set("sphere",new Er(1,12,8));let c=Ho.get("sphere").clone().scale(r,o,a);kr(n,c,e,t,i,s,0,0,l),c.dispose()}function gn(n,e,t,i,s,r,o,a,l=0,c=0,h=0){Ho.has("box")||Ho.set("box",new Fn(1,1,1));let d=Ho.get("box").clone().scale(r,o,a);kr(n,d,e,t,i,s,l,c,h),d.dispose()}function _t(n,e,t,i,s,r,o,a,l=1,c=10,h=0){let d=new An(r,o,a,c).scale(1,1,l);kr(n,d,e,t,i,s,0,0,h),d.dispose()}function xt(n,e,t,i,s,r,o=5,a=1){let l=new B(...t),c=new B(...i),h=c.clone().sub(l),d=h.length(),u=new Tn().setFromUnitVectors(cd,h.normalize()),f=new An(r,s,d,o).scale(1,1,a);f.applyQuaternion(u),l.add(c).multiplyScalar(.5),kr(n,f,e,l.x,l.y,l.z),f.dispose()}function on(n,e,t,i,s,r=0,o=0,a=0){let l=new Ii;l.moveTo(...t[0]);for(let h of t.slice(1))l.lineTo(...h);l.closePath();let c=new Ar(l,{depth:s,bevelEnabled:!1});kr(n,c,e,r,o,i,0,0,a),c.dispose()}function Qs(n,e,t,i,s,r,o,a=0,l=0,c=0){let h=new yi(r,o,5,18);kr(n,h,e,t,i,s,a,l,c),h.dispose()}function C2(n,e){for(let t of n){let i=new ft(Zs(t.pieces),t.lightMaterial??e);i.castShadow=!t.lightMaterial,i.receiveShadow=!0,t.add(i);for(let s of t.pieces)s.dispose();delete t.pieces,delete t.lightMaterial}}function R2(n,e,t){let i=e,s=i.width;_t(n,i.cloth,0,.37,0,.332*s,.213*s,.52,.66,8),it(n,i.armor,0,.48,.08,.325*s,.244,.174),_t(n,i.shadow,0,.144,0,.249*s,.256*s,.122,.78,10),_t(n,i.hem,0,.177,0,.257*s,.255*s,.022,.79,10),_t(n,i.fold,0,.103,0,.257*s,.257*s,.022,.79,10);let r=[[-.12,-.038],[-.067,-.072],[.15,.2],[.11,.232]],o=[[.13,-.14],[.165,-.105],[-.134,.223],[-.177,.202]];on(n,i.shadow,r,.181,.026,0,.38),on(n,i.hem,o,.182,.029,0,.403);for(let l=0;l<3;l++){let c=.25+l*.067;for(let h of[-1,1])gn(n,l===2?i.hem:i.armor,h*.141,c,.206,.149,.046,.037,0,h*.41,h*.07),it(n,i.gold,h*.128,c+.01,.229,.016,.016,.012)}on(n,i.gold,[[0,.054],[.052,0],[0,-.054],[-.052,0]],.202,.026,0,.144),on(n,i.fold,[[0,.028],[.028,0],[0,-.028],[-.028,0]],.228,.007,0,.144),_t(n,i.scarf,0,.675,0,.225,.244,.136,.88,10,-.11);let a=[[-.198,.077],[.198,.121],[.159,.016],[.073,-.098],[-.028,-.076],[-.161,-.011]];if(on(n,i.scarf,a,.164,.036,0,.627),xt(n,i.edge,[-.167,.672,.207],[.165,.715,.207],.015,.009),xt(n,i.fold,[-.115,.613,.205],[.114,.65,.207],.017,.009),it(n,i.scarf,-.202,.667,-.11,.159,.098,.132,-.24),t==="gale"){xt(n,i.gold,[-.255,.632,.147],[.201,.224,.207],.029,.027,7);for(let l=0;l<8;l++){let c=l/8;gn(n,i.fold,Ft(-.248,.203,c),Ft(.628,.224,c),Ft(.177,.24,c),.063,.009,.019,0,0,-.25)}}xt(n,i.shadow,[.46,-.142,-.234],[-.53,.224,-.247],.055,.047,7),xt(n,i.hem,[.42,-.127,-.273],[-.43,.19,-.286],.023,.014,5);for(let l of[.17,.68,.93])it(n,i.gold,Ft(.46,-.53,l),Ft(-.142,.224,l),-.246,.062,.061,.058)}function I2(n,e,t){_t(n,e.shadow,0,-.03,0,.118,.14,.195),it(n,e.hair,0,.204,-.031,.283,.321,.245),it(n,e.skin,0,.176,.038,.247,.273,.225);for(let s of[-1,1])it(n,e.shade,s*.232,.156,.005,.058,.082,.064,s*.21),it(n,e.gold,s*.245,.114,.037,.022,.032,.023);let i=[[-.233,.121],[-.143,.099],[0,.144],[.148,.102],[.233,.123],[.204,-.01],[.091,-.105],[-.086,-.104],[-.202,-.007]];it(n,e.shadow,0,.025,.089,.228,.146,.169),on(n,e.shadow,i,.168,.056,0,.021),on(n,e.armor,[[-.143,.089],[0,.134],[.142,.078],[.083,.019],[.059,-.051],[-.064,-.051],[-.112,.035]],.213,.049,0,.015);for(let s of[-1,1])xt(n,e.hem,[s*.052,-.026,.268],[s*.137,.038,.229],.011,.011),it(n,e.shadow,s*.108,.225,.231,.099,.052,.026,s*.16),it(n,16772832,s*.107,.225,.253,.077,.029,.016,s*.17),it(n,e.iris,s*.105,.227,.268,.025,.029,.009),it(n,e.shadow,s*.103,.227,.277,.012,.019,.006),it(n,16774876,s*.104-.009,.238,.279,.008,.009,.005),xt(n,e.hair,[s*.041,.267,.257],[s*.178,.299,.217],.021,.025);t!=="gale"&&(_t(n,e.hem,0,.32,0,.266,.273,.083,.91,10,-.11),on(n,e.gold,[[-.103,.045],[.108,.033],[.105,-.036],[-.118,-.041]],.241,.014,-.015,.322),on(n,e.shadow,[[-.044,-.02],[0,.025],[.043,-.02],[0,-.012]],.256,.006,-.014,.322),t==="ember"?([[[-.179,.346,.095],[-.346,.496,.095],.122],[[-.151,.39,.169],[-.279,.521,.249],.111],[[-.069,.419,.181],[-.109,.565,.268],.104],[[.062,.432,.129],[.158,.594,.14],.108],[[.148,.413,.095],[.31,.519,.152],.137],[[.179,.36,.092],[.295,.28,.194],.12],[[-.177,.353,.131],[-.259,.21,.171],.11]].forEach(([r,o,a],l)=>xt(n,l===3?e.strand:e.hair,r,o,a,.003,5,.67)),it(n,e.hair,0,.425,-.053,.244,.168,.215)):(it(n,e.hair,0,.407,-.047,.276,.162,.255),xt(n,e.hair,[-.072,.41,.177],[-.276,.158,.172],.132,.008,6,.76),xt(n,e.strand,[-.136,.398,.191],[-.265,.18,.181],.046,.006,5,.67),xt(n,e.hair,[.135,.411,.154],[.266,.207,.145],.129,.008,6,.79),xt(n,e.hair,[.205,.34,.012],[.265,.04,.049],.112,.011,6,.81),xt(n,e.strand,[-.022,.492,.094],[.155,.385,.228],.045,.007,5,.67)))}function P2(n,e){let t=jh(n,0,.362,-.027);t.rotation.x=-.095,t.rotation.z=-.075,t.pieces=[],_t(t,5785395,0,0,0,.552,.562,.049,.94,20),_t(t,11239754,0,.104,0,.27,.551,.184,.94,20),_t(t,14529905,0,.224,0,.08,.272,.062,.94,20),Qs(t,15521175,0,.011,0,.54,.024,Math.PI/2);for(let i of[.121,.183,.258,.326,.398,.466,.512]){let s=i<=.27?Ft(.255,.196,(i-.08)/.19):Ft(.196,.012,(i-.27)/.281);Qs(t,i>.3?13344867:15585941,0,s,0,i,.012,Math.PI/2)}for(let i=0;i<20;i++){let s=i*Math.PI/10,r=Math.cos(s),o=Math.sin(s)*.94;xt(t,i%2?14728579:9728577,[r*.074,.257,o*.074],[r*.272,.198,o*.272],.008,.009),xt(t,i%2?14072445:9531458,[r*.271,.199,o*.271],[r*.543,.018,o*.543],.011,.01)}Qs(t,e.hem,0,.155,0,.333,.016,Math.PI/2);for(let i of[-1,1])xt(t,e.gold,[i*.336,.064,.143],[i*.206,-.309,.159],.022,.02,7);return it(t,e.scarf,-.503,.011,.09,.056,.058,.048),t}function L2(n,e,t,i,s,r){let o=r*.5,a=i===3?[[-o,.015],[o,-.014],[o*.91,-s*.43],[o*.46,-s*.28],[-o*.12,-s],[-o*.73,-s*.54]]:[[-o,.009],[o,-.024],[o*.86,-s*1.08],[-o*.9,-s]];on(n,i%2?e.scarf:e.fold,a,-.017,.045),on(n,e.scarf,[[-o*.94,.002],[o,-.021],[o*.2,-s*.28],[-o*.67,-s*.85]],.027,.009),xt(n,e.edge,[o*.74,-.038,.032],[o*(i===3?.37:.65),-s*.75,.032],.012,.007),t==="ember"&&on(n,e.edge,[[-o*.78,-s*.42],[-o*.44,-s*.59],[-o*.74,-s*.78]],.035,.005)}function D2(n,e,t,i,s,r){_t(n,i.cloth,0,-.17,0,.158,.12,.363,.92,8),it(n,i.armor,s*.007,-.064,.031,.171,.135,.174);for(let o=0;o<3;o++){let a=-.12-o*.074;gn(n,o===0?i.hem:i.armor,s*.024,a,.105,.249-o*.027,.059,.116,-.07,s*.18,s*.15),gn(n,i.gold,s*.057,a,.172,.018,.025,.008,0,0,s*.15)}r==="gale"&&(_t(n,i.gold,0,-.237,.008,.133,.138,.041,.95,9),_t(n,i.fold,0,-.267,.008,.131,.136,.025,.95,9)),_t(e,i.shadow,0,-.121,0,.116,.084,.291,.95,8),gn(e,i.armor,0,-.129,.083,.153,.21,.065,.05,0,0);for(let o=0;o<3;o++)gn(e,o===1?i.hem:i.fold,0,-.072-o*.067,.122,.174-o*.017,.027,.014,0,0,s*.2);it(t,i.shadow,0,-.035,.023,.1,.105,.09),it(t,i.skin,0,-.091,.041,.092,.041,.065),it(t,i.skin,-s*.072,-.038,.072,.041,.057,.041)}function eg(n,e,t,i,s){_t(n,i.cloth,0,-.23,0,.173,.129,.47,.91,8),it(n,i.shadow,0,-.374,.01,.131,.154,.132);let r=[[-.162,.165],[.159,.124],[.153,-.151],[.09,-.217],[-.114,-.159]];on(n,i.armor,r,.109,.058,0,-.145,s*.16);for(let o=0;o<3;o++)gn(n,o===2?i.hem:i.shadow,.009*s,-.103-o*.084,.179,.26-o*.017,.024,.012,0,0,s*.15),it(n,i.gold,s*.073,-.065-o*.093,.182,.015,.013,.009);_t(e,i.shadow,0,-.184,0,.127,.086,.405,.94,8),it(e,i.armor,0,-.047,.084,.119,.103,.069),on(e,i.hem,[[-.074,.059],[.083,.055],[.059,-.162],[0,-.211],[-.057,-.15]],.076,.033,0,-.128);for(let o=0;o<3;o++)gn(e,o%2?i.shadow:i.armor,0,-.16-o*.054,.099,.174,.024,.069,0,0,s*.16);it(t,i.shadow,0,-.037,.077,.108,.096,.187),gn(t,i.armor,0,-.083,.071,.207,.055,.321),gn(t,i.hem,0,-.011,.133,.178,.031,.089,-.16,0,s*.2),xt(t,i.shadow,[0,-.016,.231],[0,-.074,.265],.014,.012)}function U2(n,e){_t(n,e.shadow,0,-.026,0,.044,.048,.348,.93,8);for(let s=0;s<5;s++)gn(n,e.scarf,0,-.151+s*.062,.039,.071,.033,.015,0,0,s%2?.42:-.42);_t(n,e.gold,0,-.199,0,.055,.049,.047,.89,7),_t(n,e.gold,0,.162,0,.131,.119,.043,.69,8),_t(n,14995626,0,.208,0,.065,.064,.063,.55,6),on(n,6847897,[[-.055,.208],[.052,.208],[.039,.791],[.002,1.28],[-.093,1.475],[-.11,1.276],[-.077,.801]],-.035,.07);let i=[[-.056,.242],[-.021,.242],[-.042,.805],[-.064,1.286],[-.093,1.474],[-.11,1.276],[-.077,.801]];on(n,15268863,i,.035,.007),on(n,11856114,i,-.042,.007),xt(n,13822455,[.052,.23,.037],[.037,.785,.037],.016,.011,5)}function N2(n,e,t){_t(n,e.cloth,0,.37,0,.334*e.width,.211*e.width,.57,.69,8),it(n,e.cloth,0,.49,.037,.32*e.width,.224,.192),_t(n,e.scarf,0,.13,0,.259*e.width,.265*e.width,.137,.76,8);for(let i of[-1,1])if(t==="forge")xt(n,e.shadow,[i*.269,.62,.174],[i*.099,.179,.213],.064,.051,6),gn(n,e.hem,i*.158,.337,.224,.1,.091,.033,0,0,i*.33);else{let s=t==="prism"?.22:.17;on(n,e.armor,[[0,.45],[i*s,.66],[i*.287,.55],[i*.158,.21]],.184,.022),xt(n,e.gold,[i*s,.66,.208],[i*.047,.36,.224],.018,.013)}t==="prism"?(Qs(n,e.gold,0,.325,.238,.062,.014),it(n,e.edge,0,.325,.238,.021,.028,.014)):t==="forge"?(gn(n,e.scarf,.225,.08,.196,.146,.249,.052,.18,.2,-.21),gn(n,e.gold,0,.12,.218,.186,.107,.027,0,0,.11)):on(n,e.hem,[[0,.524],[.088,.463],[0,.317],[-.088,.463]],.224,.015)}function sg(n,e,t){_t(n,e.shade,0,-.035,0,.114,.135,.187),it(n,e.skin,0,.183,.029,t?.216:.258,t?.254:.288,.224),it(n,e.skin,0,.162,.248,.047,.063,.051);for(let i of[-1,1])it(n,e.skin,i*(t?.209:.252),.146,.016,.055,.074,.057,i*.2),it(n,e.shade,i*.103,.221,.23,.071,.029,.026,i*-.16),xt(n,e.hair,[i*.045,.256,.251],[i*.157,.278,.212],.018,.013);it(n,e.shade,0,.076,.237,.064,.016,.021)}function F2(n,e,t,i,s){sg(n,t,!0);let r=s(n);it(n,t.hair,0,.287,-.052,.25,.229,.227);let o=i(n,0,.308,-.355);Qs(o,t.gold,0,0,0,.523,.036),Qs(o,t.edge,0,0,0,.437,.018);for(let c=0;c<12;c++){let h=c*Math.PI/6,d=Math.sin(h),u=Math.cos(h),f=c%3===0?.624:.536;xt(o,t.gold,[d*.428,u*.428,0],[d*f,u*f,0],.019,.012),c%3===0&&it(o,t.edge,d*f,u*f,0,.033,.033,.029)}let a=[],l=[];for(let c of[-1,1]){it(r,t.iris,c*.103,.223,.258,.051,.016,.009,c*-.17),it(n,t.gold,c*.235,.057,.068,.027,.075,.025,c*.16);for(let u=0;u<2;u++){let f=i(n,c*(.185+u*.049),.33-u*.08,-.075+u*.12),g=.72-u*.13;for(let x=0;x<8;x++){let p=.06-x*.003,m=-x*g/8;it(f,x%2?t.strand:t.hair,c*(.02*(x%2)+x*.014),m,-x*.009,p,.092,p,c*(x%2?.38:-.36))}it(f,t.gold,c*.096,-g*.82,-.065,.043,.034,.046),a.push({tail:f,side:c,braid:u})}let h=i(e,c*.145,.14,-.1),d=[[-.12,0],[.12,0],[c*.18,-.67],[-c*.049,-.78],[-c*.162,-.55]];on(h,t.armor,d,-.017,.032),xt(h,t.gold,[c*.12,0,.018],[c*.18,-.67,.018],.017,.013),xt(h,t.gold,[c*.18,-.67,.018],[-c*.049,-.78,.018],.013,.014),l.push({panel:h,side:c})}return(c,h,d,u,f)=>{o.rotation.set(-.72-.1*d,0,.18*c+f);for(let{tail:g,side:x,braid:p}of a)g.rotation.set(.28+h*.78+d*.5,x*.12,x*.07+.15*Math.sin(c*6.2+p));for(let{panel:g,side:x}of l)g.rotation.set(.33+h*.88+d*.62+u*.14,0,x*(.12+.07*Math.sin(c*6)))}}function k2(n,e,t){sg(n,t,!1),it(n,t.hair,0,.051,.096,.217,.156,.162),it(n,t.hair,0,.1,.239,.126,.043,.043);for(let i of[-1,1])it(n,16770507,i*.104,.222,.254,.048,.012,.01,i*-.16),it(n,t.hair,i*.099,.222,.264,.013,.015,.008),xt(e,t.skin,[i*.252,.578,0],[i*.389,.586,.012],.12,.129,8)}function js(n,e,t,i,s){let r=new bt;r.setAttribute("position",new et([...t,...i,...s,...t,...s,...i],3)),r.computeVertexNormals(),kr(n,r,e,0,0,0),r.dispose()}function O2(n,e,t,i){it(n,t.cloth,0,.211,-.04,.288,.306,.256),xt(n,t.cloth,[0,.374,-.154],[0,.585,-.252],.171,.006,5,.83),it(n,t.shadow,0,.202,.128,.246,.253,.161),on(n,15986660,[[-.21,.337],[0,.401],[.21,.337],[.188,.129],[0,.044],[-.188,.129]],.253,.042);let s=[0,.082,.568],r=[0,.253,.306];for(let a of[-1,1]){let l=[a*.134,.142,.293];js(n,a>0?15921641:14081239,r,l,s),js(n,12044740,l,[0,.061,.273],s),on(n,t.shadow,[[a*.044,.226],[a*.186,.276],[a*.165,.235],[a*.067,.205]],.298,.007),xt(n,t.gold,[a*.079,.291,.305],[a*.17,.331,.305],.018,.013)}let o=[-1,1].map(a=>{let l=i(e,a*.177,.576,-.198);for(let c=0;c<4;c++){let h=[a*c*.104,-c*.07,-c*.008],d=[a*(.82-c*.05),-.387-c*.139,-.045],u=[a*(.5-c*.043),-.29-c*.112,.099],f=[a*(.135+c*.093),-.257-c*.071,-.046];js(l,t.armor,h,d,u),js(l,t.fold,h,u,f),js(l,t.shadow,f,u,d),xt(l,t.hem,u,d,.012,.004)}return l});return(a,l,c,h,d,u)=>{o.forEach((f,g)=>{let x=g?1:-1,p=.1*Math.sin(a*7+g);f.rotation.set(.83+l*.32+c*.31+u*.29,x*(.12+h*.79-d*.45+p),x*(-.13-.2*u))})}}var tg={prism:F2,forge:k2,flock:O2};function B2(n,e,t,i,s,r,o){if(r!=="forge"){_t(n,i.cloth,0,-.172,0,.148,.1,.354,.91,8),_t(e,i.armor,0,-.124,0,.108,.089,.285,.91,8),_t(e,i.gold,0,-.236,0,.095,.098,.049,.89,8),it(n,i.armor,s*.02,-.04,.016,.147,.12,.132),it(t,r==="prism"?i.skin:i.shadow,0,-.034,.025,.091,.099,.078);return}it(n,i.skin,0,-.129,0,.173,.229,.148),it(n,i.shade,0,-.312,0,.115,.104,.117),_t(e,i.shadow,0,-.12,0,.138,.176,.296,.9,8);for(let c=0;c<3;c++)_t(e,c===1?i.hem:i.armor,0,-.05-c*.09,0,.139+c*.018,.153+c*.016,.071,.9,8);gn(t,i.shadow,0,-.09,.07,.39,.253,.285),gn(t,i.armor,0,-.058,.063,.365,.183,.31,.14,0,0);let a=o(t);for(let c=0;c<4;c++){let h=(c-1.5)*.096,d=-.195+.02*Math.abs(c-1.5);gn(t,i.hem,h,d,.091,.084,.156,.285,.08,0,h*.43),gn(t,i.armor,h,d-.054,.12,.076,.043,.219,.08,0,h*.43),xt(a,i.edge,[h-.031,d+.035,.237],[h+.015,d-.025,.239],.012,.006)}it(t,i.armor,-s*.178,-.05,.163,.069,.101,.089,s*.49);let l=[[-.151,.002,.224],[-.06,-.034,.222],[.004,-.011,.219],[.08,-.046,.222],[.152,-.006,.221]];l.slice(1).forEach((c,h)=>xt(a,i.edge,l[h],c,.012,.01))}function z2(n,e,t){_t(n,e.shadow,0,.245,0,.043,.059,.876,.97,7),_t(n,e.gold,0,.31,0,.032,.041,.588,.93,8);for(let i of[-.17,.09,.593])_t(n,e.hem,0,i,0,.058,.055,.057,.9,7);Qs(n,e.gold,0,.73,0,.173,.024),Qs(n,e.gold,0,.73,0,.173,.013,0,Math.PI/2),it(t(n),e.iris,0,.729,0,.075,.075,.075)}function ng(n,e){_t(n,e.shadow,0,-.04,0,.039,.05,.245,.77,6),gn(n,e.gold,0,.08,0,.145,.039,.069);let t=[-.101,.561,.007],i=[.064,.168,0],s=[-.076,.113,0],r=[.014,.302,.027];js(n,14876656,t,i,r),js(n,6142374,t,r,s),js(n,11790554,i,s,t)}function ig(n,e,t,i){n.position.copy(e),ld.subVectors(t,e),n.scale.y=ld.length()/i,n.quaternion.setFromUnitVectors(E2,ld.normalize())}function rg(n,e,t){let i=jm[e]??jm.ember,s=Object.hasOwn(tg,e)?tg[e]:void 0,r=e==="forge",o=e==="flock",a=Number.isFinite(Number(t))?Number(t)*2.05:0,l=new kn({vertexColors:!0,roughness:.77,metalness:.07}),c=e==="prism"||r?new St({vertexColors:!0}):void 0,h=jh(n),d=jh(h),u=[];function f(z,Q,K,D){let V=jh(z,Q,K,D);return V.pieces=[],u.push(V),V}function g(z){let Q=f(z);return Q.lightMaterial=c,Q}let x=f(d,0,.996,0);_t(x,i.shadow,0,.018,0,.253*i.width,.272*i.width,.203,.76,8);let p=f(x,0,.001,0),m=f(p,0,.774,.03);s?N2(p,i,e):(R2(p,i,e),I2(m,i,e));let v=s?.(m,p,i,f,g),T,y;if(e==="gale"){let z=P2(m,i);u.push(z),T=f(z,-.501,-.02,.091),xt(T,i.gold,[0,0,0],[-.015,-.2,.012],.021,.016),y=f(T,-.015,-.198,.012),_t(y,i.scarf,0,-.078,0,.027,.063,.159,.76,6),_t(y,i.edge,0,-.018,0,.045,.042,.035,.79,7)}else if(!s){T=f(m,0,.456,-.185),it(T,i.hair,0,.045,-.084,.129,.127,.147),_t(T,i.scarf,0,.056,-.131,.111,.117,.043,1.1,7,-.35),xt(T,i.hair,[0,.083,-.165],[.015,-.033,-.351],.121,.071,7);let z=e==="tide"?.37:.25;y=f(T,.015,-.033,-.321),xt(y,i.hair,[0,.024,.013],[.042,-.22,-z],.11,.008,7),xt(y,i.strand,[.037,.006,.002],[.145,-.122,-z*.89],.063,.002,6),xt(y,i.hair,[-.043,.016,.009],[-.112,-.165,-z*1.13],.069,.003,6)}let S=(s?[]:[-1,1]).map((z,Q)=>{let K=p,D=0;return Array.from({length:4},(V,W)=>{let oe=f(K,W===0?-.179+z*.045:0,W===0?.664:-D,W===0?-.171:0);return D=(e==="tide"?.391:.35)*(Q===0?1:.78)*(1-W*.061),L2(oe,i,e,W,D,(.288-W*.035)*(Q===0?1:.81)),K=oe,oe})}),M=[-1,1].map(z=>{let Q=f(p),K=f(p),D=f(p);return s?B2(Q,K,D,i,z,e,g):D2(Q,K,D,i,z,e),{upper:Q,lower:K,hand:D}}),w=r?void 0:f(M[1].hand,0,-.05,.035),_=o?f(M[0].hand,0,-.05,.035):void 0;o?(ng(w,i),ng(_,i)):e==="prism"?z2(w,i,g):w&&U2(w,i);let A=[-1,1].map(z=>{let Q=f(x,z*.151*i.width,-.035,0),K=f(Q,0,-.458,0),D=f(K,0,-.41,0);if(r){let V={...i,armor:i.cloth,hem:6509128,gold:i.armor};eg(Q,K,D,V,z)}else eg(Q,K,D,i,z);return{thigh:Q,calf:K,boot:D}});C2(u,l);let R=new B,L=new B,k=new B,X=new B,U=new Tn,H;function Z(z,Q){let K=Math.hypot(z.vx??0,z.vz??0),D=ys(K/4.7,0,1),V=Q*14.3+a,W=ys((z.dash??0)/.16,0,1),oe=ys((z.hit??0)/.18,0,1),Te=ys((z.stun??0)/.25,0,1),q=ys((z.attack??0)/.24,0,1),te=r&&q?0:ys((z.cast??0)/.36,0,1),N=ys((z.guard??0)/.32,0,1),G=q?Ml(1-q):0,P=q?Ml(Math.min(q*6,1)):0,ce=te?Math.min(te*5,1):0,fe=N?Math.min(N*6,1):0,Me=Math.max(P,ce,fe),Se=D*(1-Me*.72),ae=z.hp<=0;ae?H??=Q:H=void 0;let se=ae?Ml(ys((Q-H)/.43,0,1)):0;h.position.set(z.x,0,z.z),h.rotation.y=z.angle,d.position.set(se*.14,.15*se,0),d.rotation.set(-.18*oe+1.3*se,0,-.23*se),x.position.y=.991+.032*Math.sin(Q*4.1)+.073*Math.abs(Math.sin(V))*Se-W*.182-fe*.1-Te*.12-se*.17,x.rotation.y=Se*.13*Math.sin(V),p.rotation.set(.23*D+.46*W+.13*fe-oe*.27+Te*.21,Se*-.14*Math.sin(V)+P*Ft(r?.46:.86,r?-.4:-.78,G)+ce*.18,Se*.12*Math.cos(V)-P*.11+oe*.22+Te*.16*Math.sin(Q*40)),m.rotation.set(-.15*D-.31*W-.12*fe+oe*.17,-.17*p.rotation.y,.05*Math.sin(Q*3.9)-p.rotation.z*.53),v?.(Q,D,W,fe,ce,P),T?.rotation.set(-.11*D+.24*W+.15*oe+.17*Math.sin(Q*11+1.1)*Math.max(.2,D),.18*Math.sin(Q*9.8)*Math.max(.2,D),.12*Math.sin(Q*8)),y?.rotation.set(.18*W+.18*Math.sin(Q*11-.8)*Math.max(.2,D),.16*Math.sin(Q*9.8-1.4),.18*Math.sin(Q*8-.75)),S.forEach((le,de)=>le.forEach((_e,me)=>{let F=Math.sin(Q*(D?13:8)-me*1.14+de*1.65);_e.rotation.set(me===0?1.08+.53*D+F*.12+W*.29:-.14+F*(.13+D*.18)+.12*W,(de?-.19:.14)+.21*F+P*(G-.5)*.5,(me===0?de?.35:-.36:.03)+F*.17)})),A.forEach(({thigh:le,calf:de,boot:_e},me)=>{let F=me===0?-1:1,J=Math.sin(V+me*Math.PI);le.rotation.set(-.17*F+J*.86*Se-W*(F>0?-.73:.79)+.35*fe-se*.41,.03*F,F*(.12+.09*Me)),de.rotation.x=.135+Math.max(0,-J)*.82*Se+.39*fe+.44*W+se*.25,_e.rotation.x=-.72*le.rotation.x-.57*de.rotation.x});for(let le=0;le<M.length;le++){let{upper:de,lower:_e,hand:me}=M[le],F=le?1:-1,J=Math.sin(V+le*Math.PI);if(L.set(F*.34*i.width,.604,.015),k.set(F*(.43+.04*Se+.1*W),.286+Se*.079*Math.abs(J),-.023-J*.237*Se-.189*W),R.set(F*(.415+.08*Se+.17*W),.029+.18*Se*Math.abs(J)+le*.05,.17-J*.43*Se-.55*W),r){if(R.lerp(wt.set(F*.38,.35,.29-W*.69),.82-Se*.3),q&&le){let re=Ml(ys((.22-z.attack)/.055,0,1));R.lerp(wt.set(Ft(.48,.192,re),Ft(.43,.58,re),Ft(.08,.86,re)),P),k.lerp(wt.set(Ft(.53,.31,re),Ft(.31,.56,re),Ft(-.03,.47,re)),P)}}else if(o&&q){let re=Math.sin(G*Math.PI);R.lerp(wt.set(F*Ft(.61,.17,G),.37+.13*re,Ft(-.07,.65,G)),P),k.lerp(wt.set(F*Ft(.47,.34,G),.4,.23*G),P)}else if(q&&le){let re=Ft(-.15,3.05,G);wt.set(.08+.57*Math.cos(re),.47+.19*Math.sin(re),-.08+.65*Math.sin(re)),R.lerp(wt,P),wt.set(.28+.3*Math.cos(re),.43,.06+.25*Math.sin(re)),k.lerp(wt,P)}if(N&&(wt.set(F*(r?.211:.255),r?.646:le?.49:.41,r?.358:.348),R.lerp(wt,fe),wt.set(F*.455,.34,.079),k.lerp(wt,fe)),te){let re=Ml(1-te);o?wt.set(F*Ft(.19,.78,re),.57,.47):r?wt.set(F*.28,le?.61:.45,le?Ft(.38,.81,re):.25):e==="prism"?wt.set(F*.28,le?.85:.57,le?.28:Ft(.4,.85,re)):wt.set(F*(le?.27:Ft(.16,.28,re)),le?.42:Ft(.48,.64,re),le?.205:Ft(.21,.76,re)),R.lerp(wt,ce),o?wt.set(F*Ft(.35,.58,re),.45,.21):r?wt.set(F*.37,.42,le?Ft(.1,.39,re):.08):e==="prism"?wt.set(F*.39,le?.63:.49,le?.1:.31):wt.set(F*.42,.42,le?.112:.235),k.lerp(wt,ce)}Te&&(wt.set(F*.48,.57,.23),R.lerp(wt,Te*.51)),ig(de,L,k,.342),ig(_e,k,R,.264),me.position.copy(R),me.quaternion.copy(_e.quaternion)}if(X.set(.5+W*.32,.26-D*.51-W*.14,.88-W*2.05),q){let le=Ft(-.38,3.3,G);wt.set(Math.cos(le),Ft(.77,-.22,G),Math.sin(le)),X.lerp(wt,P)}N&&X.lerp(wt.set(-1.16,.7,.23),fe),te&&X.lerp(wt.set(.76,.77,-.22),ce),_&&(U.copy(M[0].hand.quaternion).invert(),wt.set(-X.x,X.y,X.z).normalize().applyQuaternion(U),_.quaternion.setFromUnitVectors(cd,wt)),w&&(U.copy(M[1].hand.quaternion).invert(),X.normalize().applyQuaternion(U),w.quaternion.setFromUnitVectors(cd,X),w.rotateY(-.35+.85*G)),l.color.setRGB(1,1-oe*.29,1-oe*.4),l.emissive.setRGB(oe*.37,oe*.063,oe*.04)}return{root:h,update:Z,dispose(){h.removeFromParent(),h.traverse(z=>{z.isMesh&&z.geometry.dispose()}),l.dispose(),c?.dispose()}}}var bl=25.8,Sl=14.4,og=[{floor:"#345454",grout:"#283d40",crest:"#d3ad74",trim:"#9a7050",cliff:"#2d3939",cliffTop:"#464944",shadow:"#1c292d",ravine:"#13272b",clouds:"#8b7769",wood:"#a53d2d",darkWood:"#472929",bark:"#513334",tiles:"#233c3c",leaves:["#ca492b","#e4843f","#96342c","#ad4b30"],gold:"#d99350",paper:"#ffc873",snow:null},{floor:"#273f55",grout:"#1d3143",crest:"#74a5a6",trim:"#638591",cliff:"#222e47",cliffTop:"#394960",shadow:"#192539",ravine:"#0a152b",clouds:"#597997",wood:"#315a70",darkWood:"#252e4d",bark:"#26394d",tiles:"#1e2b4a",leaves:["#5e8092","#426d91","#355674","#746eaa"],gold:"#c79d72",paper:"#ffd293",snow:null},{floor:"#3d5869",grout:"#2c4555",crest:"#b8cbd4",trim:"#8fa5a9",cliff:"#374b61",cliffTop:"#6d8796",shadow:"#263943",ravine:"#233a51",clouds:"#8dabb9",wood:"#865053",darkWood:"#503f4f",bark:"#4f4853",tiles:"#466374",leaves:["#a6c8d8","#e4e9e7","#839fb5","#c3d2dd"],gold:"#bba397",paper:"#ffe0a2",snow:"#c8dce3"}];function lg(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function cg(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new wr(i);return s.colorSpace=Sn,s.anisotropy=4,s}function V2(n,e){let t=lg(6217),i=new Fe(n.floor);return cg(1536,864,(s,r,o)=>{s.fillStyle=n.grout,s.fillRect(0,0,r,o);let a=34;for(let h=a,d=0;h<o-a-1;d++){let u=Math.min(o-a-h,43+t()*12);for(let f=a;f<r-a-1;){let g=Math.min(r-a-f,53+t()*(d%2?109:141)),x=i.clone().multiplyScalar(.79+t()*.43);s.fillStyle=x.getStyle();let p=2+t()*5;s.beginPath(),s.moveTo(f+p,h+1),s.lineTo(f+g-4,h+1.5),s.lineTo(f+g-1.5,h+p+1),s.lineTo(f+g-1.8,h+u-5),s.lineTo(f+g-5,h+u-2.3),s.lineTo(f+3,h+u-2),s.lineTo(f+1,h+u-p-1),s.lineTo(f+1.6,h+p),s.closePath(),s.fill(),s.fillStyle="rgba(218,226,207,.09)",s.fillRect(f+p,h+2,g-p-8,1.5),t()<.45&&g>24&&u>10&&(s.strokeStyle="rgba(6,18,24,.21)",s.lineWidth=1,s.beginPath(),s.moveTo(f+g-18,h+u-2),s.lineTo(f+g-21,h+u-9),s.lineTo(f+g-33,h+u-12),s.lineTo(f+g-38,h+u-19),s.stroke()),f+=g}h+=u}let l=s.createRadialGradient(r/2,o/2,70,r/2,o/2,755);l.addColorStop(0,e===1?"#84b2ba32":"#ced3ac26"),l.addColorStop(1,"#080d1963"),s.fillStyle=l,s.fillRect(0,0,r,o);for(let h=0;h<320;h++){let d=t()*r,u=t()*o,f=12+t()*95,g=s.createRadialGradient(d,u,0,d,u,f);g.addColorStop(0,h%4===0?"#aedbc52e":"#24223447"),g.addColorStop(1,"#00000000"),s.fillStyle=g,s.fillRect(d-f,u-f,f*2,f*2)}s.save(),s.translate(r/2,o/2),s.strokeStyle=n.crest,s.fillStyle=n.crest;let c=(h,d,u)=>{s.globalAlpha=d,s.lineWidth=u,s.beginPath(),s.arc(0,0,h,0,Math.PI*2),s.stroke()};c(265,.64,4),c(252,.44,2),c(220,.28,2),c(174,.39,2);for(let h=0;h<24;h++)s.rotate(Math.PI/12),s.globalAlpha=h%6===0?.75:.41,s.beginPath(),s.moveTo(0,-243),s.lineTo(h%6===0?9:4,-233),s.lineTo(0,-225),s.lineTo(h%6===0?-9:-4,-233),s.closePath(),s.fill();for(let h=0;h<6;h++)s.rotate(Math.PI/3),s.globalAlpha=.21,s.beginPath(),s.moveTo(0,-15),s.bezierCurveTo(-108,-49,-49,-119,0,-161),s.bezierCurveTo(49,-119,108,-49,0,-15),s.fill(),s.globalAlpha=.61,s.lineWidth=2.5,s.stroke(),s.beginPath(),s.moveTo(0,-140),s.bezierCurveTo(-18,-113,22,-74,0,-35),s.stroke(),s.beginPath(),s.moveTo(0,-54),s.quadraticCurveTo(30,-81,34,-104),s.moveTo(-1,-79),s.quadraticCurveTo(-30,-93,-29,-112),s.stroke();c(12,.7,3),s.restore(),s.lineWidth=4,s.strokeStyle=n.trim,s.strokeRect(15,15,r-30,o-30),s.globalAlpha=.58,s.lineWidth=1.5,s.strokeRect(25,25,r-50,o-50),s.strokeStyle=n.crest;for(let[h,d,u,f]of[[36,36,1,1],[r-36,36,-1,1],[36,o-36,1,-1],[r-36,o-36,-1,-1]])s.save(),s.translate(h,d),s.scale(u,f),s.lineWidth=4,s.beginPath(),s.moveTo(101,0),s.lineTo(0,0),s.lineTo(0,101),s.moveTo(73,12),s.lineTo(12,12),s.lineTo(12,73),s.moveTo(21,48),s.lineTo(21,21),s.lineTo(48,21),s.stroke(),s.restore();s.globalAlpha=1;for(let h=0;h<53e3;h++){let d=t()*r,u=t()*o;s.fillStyle=h%3===0?"rgba(215,230,222,.1)":"rgba(14,22,24,.13)",s.fillRect(d,u,1+t()*2.5,.7+t()*2)}for(let h=0;h<620;h++){let d=t()*r,u=t()<.5?t()**3*114:o-t()**3*114;s.save(),s.translate(d,u),s.rotate(t()*Math.PI),s.globalAlpha=.12+t()*.66,s.fillStyle=n.leaves[h%4],s.beginPath(),s.ellipse(0,0,1.3+t()*4,.9+t()*2,0,0,Math.PI*2),s.fill(),s.restore()}})}function hd(n){return cg(128,128,e=>{let t=e.createRadialGradient(64,64,3,64,64,62);t.addColorStop(0,n),t.addColorStop(.36,n),t.addColorStop(1,"#00000000"),e.fillStyle=t,e.fillRect(0,0,128,128)})}function Wo(n){let e=[],t=(l,c,h,d,u,f=1,g=1,x=1,p=0,m=0,v=0)=>{if(l.index){let M=l;l=M.toNonIndexed(),M.dispose()}let T=l.attributes.position.count,y=new Float32Array(T*3),S=new Fe(c);for(let M=0;M<T;M++){let w=.92+Math.floor(M/3)%7*.018;y[M*3]=S.r*w,y[M*3+1]=S.g*w,y[M*3+2]=S.b*w}l.setAttribute("color",new Ot(y,3)),l.deleteAttribute("uv"),l.scale(f,g,x).rotateX(p).rotateY(m).rotateZ(v).translate(h,d,u),e.push(l)};return{paint:t,box:(l,c,h,d,u,f,g,x=0)=>t(new Fn(1,1,1),g,l,c,h,d,u,f,0,0,x),disc:(l,c,h,d,u,f,g,x=8,p=0)=>t(new An(d,u,f,x),g,l,c,h,1,1,1,0,p),rock:(l,c,h,d,u,f,g,x,p=0)=>t(new ci(1,p),g,l,c,h,d,u,f,0,x,.14),rod:(l,c,h,d,u,f=7)=>{let g=new B().subVectors(c,l),x=new B().addVectors(l,c).multiplyScalar(.5),p=new An(h,d,g.length(),f);p.applyQuaternion(new Tn().setFromUnitVectors(new B(0,1,0),g.normalize())),t(p,u,x.x,x.y,x.z)},finish:l=>{let c=Zs(e);e.forEach(d=>d.dispose());let h=new ft(c,n);return l.add(h),h}}}function G2(n,e,t){let s=t.wood;for(let r of[-1,1]){let o=2.54*r;n.disc(o,-1.93,-8.4,.39,.61,.37,t.cliffTop),n.disc(o,-1.68,-8.4,.26,.34,.17,t.tiles),n.disc(o,-.48,-8.4,.19,.28,2.38,s,9),n.disc(o,-1.5,-8.4,.277,.283,.08,t.gold,9),n.disc(o,.58,-8.4,.204,.212,.105,t.gold,9),n.box(o,-.05,-8.4+.235,.067,1.92,.018,new Fe(s).multiplyScalar(1.22))}n.box(0,.17,-8.4,6.37,.18,.38,s),n.box(0,.255,-8.4,6.44,.07,.42,t.darkWood),n.box(0,.545,-8.4+.195,.63,.59,.12,t.darkWood),n.box(0,.58,-8.4+.26,.51,.45,.012,t.gold);for(let[r,o,a,l,c]of[[0,.56,.3,.042,0],[0,.67,.27,.037,0],[0,.505,.18,.04,0],[0,.61,.035,.24,0],[-.1,.49,.04,.18,-.64],[.1,.49,.04,.18,.64]])n.box(r,o,-8.4+.27,a,l,.014,t.darkWood,c);for(let r=-9;r<=9;r++){let o=r*.403,a=Math.pow(Math.abs(o/3.6),4)*.34,l=Math.sign(o)*Math.pow(Math.abs(o/3.6),3)*.28;n.box(o,.89+a,-8.4,.43,.23,.59,s,l),n.box(o,1.052+a,-8.4,.43,.2,.89,t.tiles,l),n.rod(new B(o,1.14+a,-8.4-.45),new B(o,1.16+a,-8.4+.45),.041,.039,t.darkWood,7),t.snow&&n.box(o,1.175+a,-8.4-.09,.425,.06,.6,t.snow,l)}for(let r of[-3.44,3.44])n.box(r,.26,-8.4,.065,.5,.065,t.darkWood),ud(n,e,t,r,-.22,-8.4+.02,.69)}function ud(n,e,t,i,s,r,o){let a=o*.31;n.disc(i,s-o*.36,r,a*1.13,a*.87,o*.16,t.darkWood,6,Math.PI/6),n.disc(i,s+o*.35,r,a*.47,a*1.4,o*.26,t.tiles,6,Math.PI/6),n.disc(i,s+o*.51,r,a*.16,a*.51,o*.15,t.gold,6,Math.PI/6),e.disc(i,s,r,a,a*.98,o*.55,t.paper,6,Math.PI/6);for(let l=0;l<6;l++){let c=(l/3+.16666666666666666)*Math.PI;n.box(i+Math.sin(c)*a,s,r+Math.cos(c)*a,.033,o*.59,.033,t.darkWood)}}function ag(n,e,t,i,s,r,o,a){let l=(d,u,f)=>new B(i+d*o,s+u*o,r+f*o),c=l(.23*a,1.3,.06),h=l(.08*a,2.2,0);n.rod(l(0,0,0),c,.115*o,.26*o,e.bark),n.rod(c,h,.069*o,.119*o,e.bark);for(let d=0;d<8;d++){let u=d*2.389+t()*.6,f=.46+t()*1.11,g=l(Math.cos(u)*f+a*.28,2.2+t()*.96,Math.sin(u)*f*.83);n.rod(d%2===0?h:c,g,.025*o,.066*o,e.bark,5);for(let x=0;x<6;x++){let p=(t()-.5)*.98*o,m=(t()-.5)*1.15*o;n.rock(g.x+p,g.y+(t()-.3)*.55*o,g.z+m,(.43+t()*.31)*o,(.22+t()*.31)*o,(.43+t()*.32)*o,e.leaves[(d+x)%4],u+x,x%3===0?1:0)}}for(let d=0;d<4;d++){let u=d*Math.PI/2+.4;n.rod(l(0,.24,0),l(Math.cos(u)*.52,-.02,Math.sin(u)*.49),.024*o,.12*o,e.bark,5)}}function H2(n,e,t,i){let{box:s,rock:r,disc:o,rod:a}=n;s(0,-.56,0,bl+.32,1.09,Sl+.32,t.cliffTop),s(0,-1.16,0,bl+.07,.25,Sl+.07,t.shadow),s(0,-.19,0,bl+.46,.26,Sl+.46,t.tiles),s(0,-.095,0,bl+.53,.14,Sl+.53,t.cliffTop);for(let l of[-1,1]){for(let c=0;c<18;c++){let h=c*1.55-13.2,d=.6+i()*1.7;r(h,-1.8-d*.67,l*(7.08+i()*.63),1.04+i(),d,.68+i()*.47,c%3===0?t.cliffTop:t.cliff,i()*Math.PI)}for(let c=0;c<9;c++){let h=c*1.85-7.19;r(l*(13.25+i()),-1.7-i()*2,h,.8+i()*1.64,1.4+i()*1.9,1.15+i(),c%3===0?t.cliffTop:t.cliff,i()*Math.PI)}}for(let l of[-1,1]){let c=l*7.79;for(let h=0;h<12;h++){let d=4.45+.71*h;s(l*d,-.146-h*.019,c,.72,.355,.69,t.cliffTop),s(l*d,-.281-h*.02,c,.73,.075,.72,t.tiles)}}for(let l of[-1,1]){let c=l*(l>0?8.05:7.86),h=l>0?-.29:-.82;for(let d of[-1,1])for(let u=0;u<6;u++){let f=d*(4.49+u*1.51);o(f,h,c,.2,.26,.23,t.tiles,4,Math.PI/4),s(f,h+.47,c,.185,1.01,.188,t.wood),s(f,h+.99,c,.235,.092,.225,t.gold),o(f,h+1.085,c,.034,.113,.13,t.darkWood,6),u>0&&(s(f-d*.75,h+.52,c,1.49,.13,.115,t.wood),s(f-d*.75,h+.81,c,1.5,.135,.159,t.wood),s(f-d*.75,h+.89,c,1.49,.044,.19,t.darkWood),s(f-d*.75,h+.66,c,.1,.39,.092,t.darkWood)),(u===0||u===4)&&ud(n,e,t,f,h+1.25,c,.59)}}for(let l=0;l<12;l++){let c=l<6?-1:1,h=l%6,d=c*(7.47+h*.39),u=-.24-h*.21-(c<0?h*.09:0);s(0,u,d,6.33-h*.13,.36,.54,t.cliffTop),s(0,u+.17,d+.06,6.35-h*.13,.069,.49,t.tiles),s(0,u+.212,d+.11,6.24-h*.13,.024,.07,t.trim)}for(let l of[-1,1]){s(l*3.63,-1.39,-8.42,1.26,.31,2.46,t.cliffTop);for(let h of[5.9*l,10.45*l])o(h,-1.48+.11,-8.53,.28,.34,.22,t.cliffTop,6),s(h,-1.48+.84,-8.53,.091,1.51,.091,t.darkWood),s(h,-1.48+1.58,-8.53,.63,.07,.079,t.gold),s(h,-1.48+1.13,-8.53+.035,.49,.827,.035,t.wood),s(h,-1.48+1.14,-8.53+.06,.08,.67,.011,t.gold),s(h,-1.48+.76,-8.53+.062,.49,.053,.012,t.gold),n.paint(new En(1),t.paper,h,-1.48+1.31,-8.53+.075,.12,.12,.035);for(let h=0;h<4;h++){let d=l*(10.3+h*1.35);r(d,-2.08-i()*.9,-8-i()*2.25,1.04+i(),.7+i()*.8,1+i(),t.cliffTop,i()),t.snow&&r(d,-1.29-i()*.45,-8.7,.85,.18,.7,t.snow,i())}for(let h=0;h<2;h++){let d=l*(13.58+h*.34),u=h===0?-3.9:5.8;r(d,-1.64,u,1.32,1.17,1.44,t.cliffTop,i(),1),ag(n,t,i,d,-1.22,u,h===0?.87:.64,l)}ag(n,t,i,l*8.27,-1.9,-9.4,.67,l);let c=new B(l*3.54,-.27,-8.97);for(let h=1;h<10;h++){let d=new B(l*(3.54+h*.87),-.27-Math.sin(h*.35)*.28,-8.97);a(c,d,.023,.023,t.gold,5),h%2===1&&s(d.x,d.y-.14,d.z,.066,.23,.026,t.paper,.23*l),c.copy(d)}}G2(n,e,t)}function W2(n,e,t,i,s){let r=hd(e.clouds+"92");i.push(r);let o=new St({map:r,transparent:!0,opacity:.36,depthWrite:!1});s.push(o);let a=[[-11,16,17,5],[-2,17,18,5.5],[9,16.8,18,6],[-13,-11.5,15,7],[0,-13,25,7],[14,-12,15,7],[-17,2,13,16],[17,2.8,14,18]],l=new ai(new sn(1,1),o,a.length),c=new Dt;for(let[h,[d,u,f,g]]of a.entries())c.position.set(d,-5-t()*.5,u),c.rotation.set(-Math.PI/2,0,0),c.scale.set(f,g,1),c.updateMatrix(),l.setMatrixAt(h,c.matrix);n.add(l)}function X2(n,e,t,i,s){let r=hd(e.paper+"94");i.push(r);let o=new St({map:r,blending:ui,depthWrite:!1,transparent:!0,opacity:t===1?.74:.36,toneMapped:!1});s.push(o);let a=new ai(new sn(1,1),o,10),l=new Dt;l.rotation.x=-Math.PI*.31;let c=0;for(let h of[-1,1]){for(let d of[4.49,10.53])for(let[u,f]of[[.96,8.22],[.43,-7.7]])l.position.set(h*d,u,f),l.scale.set(1.33,1.33,1),l.updateMatrix(),a.setMatrixAt(c++,l.matrix);l.position.set(h*3.44,-.22,-8.21),l.scale.set(1.59,1.59,1),l.updateMatrix(),a.setMatrixAt(c++,l.matrix)}n.add(a)}function q2(n,e,t){let i=new pt,s=new pt,r=new pt,o=new pt;i.add(s,r),s.add(o);let a=Wo(e),l=Wo(e),c=Wo(e),h=Wo(t),d=n.cliffTop,u=new Fe(n.cliffTop).lerp(new Fe("#899797"),.36),f=u.clone().multiplyScalar(1.35);a.disc(0,.075,0,.79,.97,.15,d,8,Math.PI/8),a.disc(0,.18,0,.61,.775,.12,f,8,Math.PI/8),a.disc(0,.29,0,.41,.55,.14,u,8,Math.PI/8),a.disc(0,.65,0,.26,.34,.62,u,4,Math.PI/4),a.disc(0,.996,0,.49,.3,.145,d,6,Math.PI/6),a.disc(0,1.08,0,.56,.51,.083,f,6,Math.PI/6),ud(a,h,n,0,1.41,0,.79);let g=n.snow??f;a.disc(0,1.77,0,.31,.64,.155,g,6,Math.PI/6),a.disc(0,1.94,0,.155,.31,.179,d,6,Math.PI/6),a.rock(0,2.09,0,.112,.13,.112,f,.8);for(let x=0;x<4;x++){let p=x*Math.PI/2;a.paint(new En(.085),d,Math.sin(p)*.221,.69,Math.cos(p)*.221,1,1.63,1);let m=[[-.19,.92],[-.06,.81],[-.1,.67],[.046,.52],[.027,.37]];for(let v=1;v<m.length;v++){let T=([y,S])=>new B(y*Math.cos(p)+.257*Math.sin(p),S,.257*Math.cos(p)-y*Math.sin(p));c.rod(T(m[v-1]),T(m[v]),.024,.027,n.shadow,5)}}l.disc(0,.061,0,.86,.95,.12,d,7,.22);for(let x=0;x<7;x++){let p=x*2.399,m=.11+x*.088;l.rock(Math.cos(p)*m,.185-x*.016,Math.sin(p)*m,.265,.195-x*.013,.21,x%2?f:u,p)}return a.finish(s).castShadow=!0,h.finish(s),c.finish(o),l.finish(r),{display:i,standing:s,rubble:r,crack:o,hp:void 0,hit:-100}}function Y2(n,e,t,i,s){let r=t===2?96:61,o=t===2?new En(1):new el(new Ii([new Ce(-.13,0),new Ce(-.05,.046),new Ce(-.06,.1),new Ce(.005,.069),new Ce(.066,.112),new Ce(.061,.045),new Ce(.13,.008),new Ce(.049,-.043),new Ce(.034,-.1),new Ce(-.022,-.053),new Ce(-.086,-.067)])),a=new St({side:Ut,transparent:!0,opacity:t===0?.75:.6});s.push(a);let l=new ai(o,a,r);l.instanceMatrix.setUsage(Ui),l.frustumCulled=!1,n.add(l);let c=Array.from({length:r},(d,u)=>(l.setColorAt(u,new Fe(e.leaves[u%4])),{x:i()*33,y:i()*4.9,z:i()*20,spin:i()*6.28,speed:.18+i()*.52,size:.29+i()*.71})),h=new Dt;return d=>{for(let[u,f]of c.entries()){let g=f.spin+d*f.speed,x=d*(t===2?.4:.58)+Math.sin(g)*.54;h.position.set(-16.5+(f.x+x+33)%33,.06+((f.y-d*f.speed)%4.9+4.9)%4.9,-9.2+f.z+Math.sin(g*.9)*.8),h.rotation.set(g*1.65,g,g*.42),h.scale.setScalar(f.size*(t===2?.035:.88)),h.updateMatrix(),l.setMatrixAt(u,h.matrix)}l.instanceMatrix.needsUpdate=!0}}function hg(n,e,t=0){let i=og[t]??og[0],s=lg(8372),r=new pt;r.name="Mountain shrine",n.add(r);let o=[],a=[],l=V2(i,t);o.push(l);let c=new kn({map:l,roughness:.94,metalness:.015}),h=new kn({roughness:.91,vertexColors:!0,flatShading:!0}),d=new St({vertexColors:!0,toneMapped:!1}),u=new St({color:i.ravine});a.push(c,h,d,u);let f=new ft(new sn(bl,Sl),c);f.rotation.x=-Math.PI/2,f.receiveShadow=!0,r.add(f);let g=new ft(new sn(100,100),u);g.rotation.x=-Math.PI/2,g.position.y=-7,r.add(g),W2(r,i,s,o,a);let x=Wo(h),p=Wo(d);H2(x,p,i,s),x.finish(r).receiveShadow=!0,p.finish(r),X2(r,i,t,o,a);let m=hd("#141a238a"),v=new St({map:m,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3});o.push(m),a.push(v);let T=new sn(1,1),y=[],S=Y2(r,i,t,s,a);function M(w,_){for(S(w);y.length<_.length;){let A=q2(i,h,d),R=new ft(T,v);R.rotation.x=-Math.PI/2,R.position.y=.012,A.display.add(R),A.shade=R,r.add(A.display),y.push(A)}for(let[A,R]of y.entries()){let L=_[A];if(R.display.visible=!!L,!L){R.hp=void 0;continue}let{x:k,z:X,r:U,hp:H,maxHp:Z}=L,z=H/(Z||1);R.hp!==void 0&&H<R.hp&&(R.hit=w),(H>R.hp||w<R.hit)&&(R.hit=-100),R.hp=H,R.display.position.set(k,0,X),R.display.scale.setScalar(U),R.shade.scale.set(2.73,2.3,1),R.shade.position.x=.14,R.shade.position.z=.12,R.standing.visible=H>0,R.rubble.visible=H<=0,R.crack.visible=z<.67;let Q=Math.max(0,1-(w-R.hit)*5);R.standing.rotation.z=Math.sin((w-R.hit)*55)*Q*.1}}return M(0,e),{update:M,dispose(){let w=new Set([T]);r.traverse(_=>{_.geometry&&w.add(_.geometry),_.isInstancedMesh&&_.dispose()});for(let _ of w)_.dispose();for(let _ of a)_.dispose();for(let _ of o)_.dispose();n.remove(r)}}}var wl=Math.PI*2,Z2=n=>Math.max(0,Math.min(1,n)),Qh={lens:[10050047,16762202,16777165],rail:[10050047,16762202,16777165],hammer:[14038033,16742443,16773282],punch:[14562577,16748082,16773808],echo:[14562577,16748082,16773808],nest:[2530414,9043921,15400946]},ug={lens:.82,rail:.68,hammer:.92,punch:.53,echo:.61,nest:.56},fg={lens:0,hammer:1,nest:2,rail:3},$2=24,J2=Object.fromEntries(Object.entries(Qh).map(([n,e])=>[n,e.map(t=>new Fe(t))])),K2=`
  varying vec2 u;
  void main() {
    u = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,j2=`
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
`;function dg(n,e){let t=e.flatMap(s=>s.flatMap(r=>n[r])),i=new bt;return i.setAttribute("position",new et(t,3)),i}function Q2(n,e){let t=[n.getAttribute("position"),e.getAttribute("position")],i=new Dt;i.position.set(.25,.04,-.06),i.rotation.y=.18,i.scale.set(.29,.025,.026),i.updateMatrix();let s=new B,r=[],o=[];for(let[a,l]of[8316348,2132593].entries()){let c=new Fe(l),h=t[a];for(let d=0;d<h.count;d++)s.fromBufferAttribute(h,d),a===1&&s.applyMatrix4(i.matrix),r.push(s.x,s.y,s.z),o.push(c.r,c.g,c.b)}n.setAttribute("position",new et(r,3)),n.setAttribute("color",new et(o,3))}function pg(n){let e=new pt;e.name="Echo spell effects",n.add(e);let t=new Map,i=new Map,s=[],r={plane:new sn(1,1),box:new Fn(1,1,1),gem:new En(1,0),chip:new tl(1,0),hoop:new yi(1,.033,6,64).rotateX(Math.PI/2),hex:new yi(1,.045,5,6).rotateX(Math.PI/2),ring:new qi(.95,1,80).rotateX(-Math.PI/2),beam:new An(1,1,1,8,1).rotateX(Math.PI/2),bird:dg([[0,.09,.6],[0,.14,.15],[0,.17,-.43],[-.15,0,.01],[.15,0,.01],[0,-.07,-.13],[0,.28,.34]],[[0,1,6],[0,6,3],[0,4,6],[3,6,1],[4,1,6],[1,3,2],[1,2,4],[2,3,5],[2,5,4],[0,5,3],[0,4,5]]),wing:dg([[0,.04,.18],[0,0,-.3],[.37,.08,-.06],[.66,-.035,-.22],[.31,-.09,-.32],[.23,.025,.06]],[[0,5,2],[0,2,1],[1,2,4],[5,3,2],[2,3,4]])};Q2(r.wing,r.gem);let o=new Map,a=new Dt,l,c=!0,h=!0,d=!0,u=(D=e)=>{let V=new pt;return D.add(V),V};function f(D,V=1,W=!1){return new St({color:D,opacity:V,transparent:V<1||W,side:Ut,depthWrite:V===1&&!W,blending:W?ui:$i,toneMapped:!1,forceSinglePass:W})}function g(D,V,W,oe=0,Te=0,q=0){let te=new ft(V,W);return te.position.set(oe,Te,q),D.add(te),te}function x(D,V,W,oe){let Te=new ai(V,W,oe);return Te.instanceMatrix.setUsage(Ui),Te.frustumCulled=!1,D.add(Te),Te}function p(D){return Array.from({length:D},()=>new Dt)}function m(D,V){let W=0;for(let oe of V)oe.visible&&(oe.updateMatrix(),D.setMatrixAt(W++,oe.matrix));D.count=W,D.visible=W>0,W>0&&(D.instanceMatrix.needsUpdate=!0)}function v(D,V,W){let[oe,Te,q]=Qh[V],te=g(D,r.plane,new rn({vertexShader:K2,fragmentShader:j2,transparent:!0,depthWrite:!1,side:Ut,toneMapped:!1,uniforms:{mode:{value:W},clock:{value:0},remaining:{value:1},alpha:{value:1},low:{value:new Fe(oe)},high:{value:new Fe(Te)},white:{value:new Fe(q)}}}),0,.045);return te.rotation.x=-Math.PI/2,te}function T(D,V=!1){let W=u(D),oe=f(15400946),Te=f(16777215);Te.vertexColors=!0,g(W,r.bird,oe);let q=[-1,1].map(N=>{let G=u(W);return G.scale.x=N,G.position.x=N*.05,g(G,r.wing,Te),G}),te;if(V){let N=v(W,"nest",4);te=N.material;let G=g(W,r.plane,te);N.position.set(-.17,-.055,-.88),G.position.set(.17,-.055,-.88),N.rotation.set(-Math.PI/2,0,-.15),G.rotation.set(-Math.PI/2,0,.15),N.scale.set(.42,1.52,1),G.scale.copy(N.scale)}return{group:W,wings:q,tailMaterial:te}}function y(D,V){D.group.rotation.z=.1*Math.sin(V*8),D.wings.forEach((W,oe)=>{W.rotation.z=(oe?1:-1)*(.24+.61*Math.sin(V*20))}),D.tailMaterial&&(D.tailMaterial.visible=d,D.tailMaterial.uniforms.clock.value=V)}function S(D){let V=u(),W=v(V,D,fg[D]),[,oe,Te]=Qh[D],q=u(V),te=[],N=[],G={lens:8,nest:6,hammer:11,rail:6}[D],P=p(G),ce=D==="hammer"?f(oe,.82,!0):D==="lens"?f(oe,.88,!0):f(Te,.9,!0),fe=x(q,D==="hammer"?r.chip:r.gem,ce,G);if(D==="lens"){te.push(g(q,r.hoop,f(oe,.91,!0)),g(q,r.hoop,f(Te,.72,!0)),g(q,r.hex,f(11830527,.8,!0)));let Me=g(q,r.gem,f(Te,.9,!0));Me.scale.set(.25,.53,.25),te.push(Me)}else if(D==="nest"){te.push(g(q,r.hex,f(oe,.77,!0)));for(let Me=0;Me<3;Me++)N.push(T(q))}else D==="rail"&&te.push(g(q,r.hex,f(oe,.86,!0)));return{node:V,surface:W,details:q,hoops:te,shards:P,shardBatch:fe,cranes:N}}function M(D,V,W){let{kind:oe,x:Te,z:q,angle:te=0,r:N=1,length:G=12}=D,P=Z2(D.life/Math.max(.01,D.maxLife||1)),ce=1-P,{node:fe,surface:Me,details:Se,hoops:ae,shards:se,shardBatch:le,cranes:de}=V;if(fe.position.set(Te,0,q),fe.rotation.y=te,Me.material.uniforms.remaining.value=P,Me.material.uniforms.clock.value=W,Me.scale.set(2*N,oe==="rail"?G:2*N,1),Me.position.z=oe==="rail"?G*.5:0,oe==="lens"){Se.position.y=1.63-.63*ce;let _e=Math.min(N*.67,2.1)*(1-ce*.34);ae[0].rotation.set(.63+Math.sin(W*2)*.23,W*1.3,.38),ae[1].rotation.set(-.58,-W*1.8,-.48),ae[2].rotation.set(.12,W*.96,.07),ae[0].scale.setScalar(_e),ae[1].scale.setScalar(_e*.84),ae[2].scale.setScalar(_e*1.14),ae[3].rotation.set(.22,W*3,.19),se.forEach((me,F)=>{let J=F*wl/se.length-W*(1.4+ce);me.position.set(Math.sin(J)*_e,.22*Math.sin(J*3),Math.cos(J)*_e),me.scale.set(.1,.19+ce*.09,.1),me.rotation.y=J})}else if(oe==="hammer")se.forEach((_e,me)=>{let F=me*wl/se.length,J=.55+.45*Math.sin(W*17+me*2),re=N*(.18+ce*(.52+.21*Math.sin(me*5)));_e.position.set(Math.sin(F)*re,.04+ce*.47*J,Math.cos(F)*re),_e.rotation.set(F,W+me,J*.73),_e.scale.setScalar(.1+ce*.16*J)});else if(oe==="nest"){Se.position.y=1.09+.09*Math.sin(W*5);let _e=Math.min(1,N*.72);ae[0].scale.setScalar(_e),ae[0].rotation.y=-W*.74,de.forEach((me,F)=>{let J=W*(1.15+ce*.8)+F*wl/de.length;me.group.position.set(Math.sin(J)*_e,.12+.17*Math.sin(J*2),Math.cos(J)*_e),me.group.rotation.y=J+Math.PI/2,me.group.scale.setScalar(.49+ce*.13),y(me,W+F*.26)}),se.forEach((me,F)=>{let J=F*wl/se.length;me.visible=(F+1)/se.length>ce,me.visible&&(me.position.set(Math.sin(J)*_e*1.2,-.11,Math.cos(J)*_e*1.2),me.scale.setScalar(.12))})}else Se.position.y=.66,ae[0].scale.setScalar(Math.min(N,1.12)*(.95-ce*.47)),ae[0].rotation.set(Math.PI/2,0,W*1.8),se.forEach((_e,me)=>{let F=W*3+me*wl/se.length,J=Math.min(N,1.12)*(.93-ce*.53);_e.position.set(Math.sin(F)*J,Math.cos(F)*J,.03),_e.scale.set(.1,.1,.22+ce*.28),_e.rotation.z=-F});m(le,se)}function w(D){D.removeFromParent();let V=new Set;D.traverse(W=>{W.material&&V.add(W.material),W.isInstancedMesh&&W.dispose()});for(let W of V)W.dispose()}function _(D,V){let W=o.get(D)?.pop();return W?(e.add(W.node??W.group),W):V()}function A(D,V,W){let oe=o.get(D);oe||(oe=[],o.set(D,oe));let Te=V.node??V.group;oe.length===W?w(Te):(Te.removeFromParent(),oe.push(V))}function R(D,V){for(let[W,oe]of D)V.has(W)||(A(oe.poolKey,oe,oe.poolKey==="crane"?8:2),D.delete(W));V.clear()}function L(D){let[V,W,oe]=Qh[D],Te=u(),q=[],te=p(D==="rail"?8:D==="punch"?4:0),N=[],G=D==="rail"||D==="punch",P=f(W,.72,!0),ce=f(V,.38,!0),fe=f(oe,.96,!0),Me=g(Te,D==="lens"?r.hex:r.ring,P,0,.073),Se=g(Te,r.ring,ce,0,.062);if(G){let le=D==="rail"?r.beam:r.gem;for(let de of[ce,P,fe])q.push(g(Te,le,de));if(D==="punch")te.forEach((de,_e)=>de.rotation.set(.23,.16,_e*.05-.08)),N.push({mesh:x(Te,r.box,P,4),transforms:te});else for(let[de,_e]of[fe,P].entries())N.push({mesh:x(Te,r.hex,_e,4),transforms:te.filter((me,F)=>F%2===de)})}else for(let le of[ce,P,fe])q.push(g(Te,D==="hammer"?r.chip:r.gem,le));let ae=x(Te,r.chip,f(16777215,.92,!0),D==="rail"?70:40),se=Array.from({length:ae.count},(le,de)=>{let _e=de*2.399963;return ae.setColorAt(de,J2[D][de%3]),{x:Math.sin(_e),z:Math.cos(_e),speed:0,size:0,position:0,lift:0}});return{node:Te,type:D,line:G,layers:q,glints:te,glintBatches:N,ring:Me,outer:Se,dust:ae,debris:se,bloom:ce,glow:P,flash:fe}}function k(D){A("impact:"+D.type,D,4)}function X(D){let V=D.type;if(!Object.hasOwn(ug,V))return;s.length===$2&&k(s.shift());let W=_("impact:"+V,()=>L(V));W.start=void 0,W.radius=D.r??(V==="punch"?.8:2.4),W.length=D.length??(V==="rail"?12:3.25),W.node.position.set(D.x,0,D.z),W.node.rotation.y=D.angle??0;let oe=(Te,q)=>Math.abs(Math.sin(Te*47.359+q*391.6+D.x*.4+D.z*1.3)*5973.108)%1;W.debris.forEach((Te,q)=>{Te.size=.055+oe(q,1)*.13,Te.speed=.76+oe(q,2)*1.03,Te.position=W.line?oe(q,3)*W.length:0,Te.lift=.38+oe(q,4)*2.1}),s.push(W)}function U(D,V){let{type:W,radius:oe,length:Te,line:q,ring:te,outer:N,glow:G,bloom:P,flash:ce,layers:fe,glints:Me,glintBatches:Se,dust:ae,debris:se}=D,le=1-(1-V)**3,de=(1-V)**1.46;G.opacity=.82*de,P.opacity=.5*de,ce.opacity=.99*de**1.68,ae.material.opacity=.86*de,te.scale.setScalar((q?Math.min(oe,1.2):oe)*(.27+le*1.18)),te.rotation.y=le*.6,N.scale.setScalar((q?Math.min(oe,1.2):oe)*(.42+le*1.39)),W==="rail"?(fe.forEach((me,F)=>{let J=oe*[.99,.68,.26][F]*Math.max(.06,1-V*1.21);me.scale.set(J,J*[.96,.72,.64][F],Te),me.position.set(0,.77+F*.03,Te*.5),me.rotation.z=.42+le*.31*(F%2?-1:1)}),Me.forEach((me,F)=>{me.position.set(0,.78,Te*((F+.32)/Me.length)),me.rotation.set(Math.PI/2,0,F*.34+le),me.scale.setScalar(oe*(.52+Math.sin(V*Math.PI)*.69))})):W==="punch"?(fe.forEach((me,F)=>{me.position.set(0,.9+F*.055,Te*(.4+le*.48)),me.scale.set(oe*[.97,.69,.43][F]*(.46+de*.55),.57-F*.14,Te*(.34-F*.053)),me.rotation.z=le*.47}),Me.forEach((me,F)=>{me.position.set((F-1.5)*.2,1.04+.08*Math.sin(F),Te*(.54+le*.47)),me.scale.set(.19*de,.25*de,.39*de)})):fe.forEach((me,F)=>{let J=W==="hammer"?2.15:W==="lens"?1.78:.84;me.position.set(0,.21+(1-V)*(.47+F*.09),0),me.scale.set(oe*(.44-F*.11)*de,J*(.84-F*.18)*de,oe*(.47-F*.11)*de),me.rotation.set(.12+le*.2,F*.73+le*1.2,-.14)});for(let{mesh:me,transforms:F}of Se)m(me,F);if(ae.visible=h,!h)return;ae.count=c?se.length:W==="rail"?36:24;let _e=Math.sin(V*Math.PI);for(let me=0;me<ae.count;me++){let F=se[me],J=oe*le*F.speed;a.position.set(F.x*J,Math.max(.07,.21+_e*F.lift+(q?.43:0)),q?F.position+F.z*le*.57:F.z*J),a.rotation.set(me+V*5,V*7-me,V*8),a.scale.set(F.size*de,F.size*de*1.5,F.size*de),a.updateMatrix(),ae.setMatrixAt(me,a.matrix)}ae.instanceMatrix.clearUpdateRanges(),ae.instanceMatrix.addUpdateRange(0,ae.count*16),ae.instanceMatrix.needsUpdate=!0}let H=new Set,Z=new Set;function z(D,V){if(Number.isFinite(V)||(V=l??0),l!==void 0&&V<l)for(let W=s.length-1;W>=0;W--)s[W].start!==void 0&&(k(s[W]),s.splice(W,1));l=V;for(let W of D.zones??[]){if(!Object.hasOwn(fg,W.kind)||W.life<=0)continue;let oe=W.kind+":"+W.id;if(H.add(oe),!t.has(oe)){let Te="zone:"+W.kind,q=_(Te,()=>S(W.kind));q.poolKey=Te,t.set(oe,q)}M(W,t.get(oe),V)}R(t,H);for(let W of D.shots??[]){if(W.kind!=="crane")continue;if(Z.add(W.id),!i.has(W.id)){let q=_("crane",()=>T(e,!0));q.poolKey="crane",i.set(W.id,q)}let oe=i.get(W.id),Te=V+(Number(W.id)||0)*.37;oe.group.position.set(W.x,1.04+.13*Math.sin(Te*9),W.z),oe.group.rotation.y=Math.atan2(W.vx,W.vz),oe.group.scale.setScalar(Math.max(.74,2*(W.r??.4))),y(oe,Te)}R(i,Z);for(let W=s.length-1;W>=0;W--){let oe=s[W];oe.start??=V;let Te=(V-oe.start)/ug[oe.type];Te>=1?(k(oe),s.splice(W,1)):U(oe,Te)}}function Q(){w(e),e.clear();for(let D of o.values())for(let V of D)w(V.node??V.group);o.clear(),t.clear(),i.clear(),s.length=0;for(let D of Object.values(r))D.dispose()}function K(D){c=D.tier==="high",h=D.particles,d=D.trails}return{update:z,burst:X,dispose:Q,setQuality:K}}var eu=Math.PI*2,mg=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),Qi={prism:[9590015,16763984,16773068],forge:[16728097,16747032,16768934],flock:[641685,8912863,15532024],ember:[16737835,16765291,16774092],tide:[1363925,8911850,15925235],gale:[16103751,16771221,16775375],blue:[3054019,10287103,16121855],coral:[14174787,16751217,16772834]},eS={fire:"ember",wave:"tide",wind:"gale"},tS={fire:0,pool:1,vortex:2,warning:3},nS=`
  varying vec2 vUv;
  varying vec3 vNormal;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,iS=`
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
`,sS=`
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
`,rS=`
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
`;function fd(n,e,t){let i=[],s=[],r=[];for(let a=0;a<=t;a++){let l=a/t,c=n(l),h=n(l+.001).sub(c),d=new B(-h.z,0,h.x).normalize().multiplyScalar(e(l)*.5);if(i.push(c.x-d.x,c.y-.035,c.z-d.z),i.push(c.x+d.x,c.y+.035,c.z+d.z),s.push(l,0,l,1),a<t){let u=a*2;r.push(u,u+2,u+1,u+1,u+2,u+3)}}let o=new bt;return o.setAttribute("position",new et(i,3)),o.setAttribute("uv",new et(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function oS(){let n=[],e=[],t=[[.14,.02,.1],[.17,0,.31],[-.05,.012,.98],[-.21,-.025,.45],[-.1,-.07,.12],[-.018,.085,.42]],i=[[0,1,5,11588569],[1,2,5,16187391],[2,3,5,8036011],[3,4,5,5403007],[4,0,5,14609904],[4,3,2,2701640],[4,2,1,6060678],[4,1,0,7243665]],s=new Fe;for(let o=0;o<4;o++){let a=Math.cos(o*eu/4),l=Math.sin(o*eu/4);for(let[c,h,d,u]of i){s.setHex(u);for(let f of[c,h,d]){let[g,x,p]=t[f];n.push(g*a+p*l,x,-g*l+p*a),e.push(s.r,s.g,s.b)}}}let r=new bt;return r.setAttribute("position",new et(n,3)),r.setAttribute("color",new et(e,3)),r.computeVertexNormals(),r}function gg(n){let e=new pt;e.name="Combat effects",n.add(e);let t=new Set,i=F=>(t.add(F),F),s=F=>i(new St({toneMapped:!1,...F})),r=(F,J)=>i(new rn({vertexShader:nS,fragmentShader:F,uniforms:J,depthWrite:!1,transparent:!0,side:Ut,toneMapped:!1})),o=(F,J)=>r(sS,{color:{value:new Fe(F)},core:{value:new Fe(J)},opacity:{value:1},time:{value:0}});function a(F,J,re,I=0){let ie=new ft(F,J);return ie.renderOrder=I,re.add(ie),ie}let l=i(new sn(2,2).rotateX(-Math.PI/2)),c=i(new qi(.89,1,64).rotateX(-Math.PI/2)),h=i(new Wa(1,28).rotateX(-Math.PI/2)),d=i(new Er(1,28,16)),u=i(new ci(1,1)),f=i(oS()),g=i(new qi(.075,.145,18).rotateX(-Math.PI/2)),x=i(new sn(2,2)),p=i(new En(1,0)),m=s({color:925739,transparent:!0,opacity:.3,depthWrite:!1}),v=s({vertexColors:!0,side:Ut}),T=s({color:1717312,side:Ut}),y=r(`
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
  `,{color:{value:new Fe(15859711)}});y.blending=ui;let S=i(fd(F=>new B(Math.sin(F*Math.PI)*.44,Math.sin(F*Math.PI)*.25,-3+F*3.27),F=>.09+F*.52,30)),M=i(fd(F=>{let J=-1.26+F*2.52;return new B(Math.sin(J),.12+Math.sin(J)*.28,Math.cos(J))},F=>.07+.38*Math.sin(F*Math.PI),32)),w=i(fd(F=>{let J=-1.45+F*2.9,re=.82+F*.24;return new B(Math.sin(J)*re,.25+F*.73,Math.cos(J)*re)},F=>.1+.45*Math.sin(F*Math.PI),42)),_={};for(let[F,[J,re,I]]of Object.entries(Qi))_[F]={trail:o(J,re),arc:o(re,I),core:s({color:I}),rim:s({color:re}),color:s({color:J}),shadow:s({color:J,transparent:!0,opacity:.21,depthWrite:!1,side:Ut})};let A=[],R=[],L=[],k=[],X=[],U=!0,H=!0,Z=0,z=0,Q=0,K=250,D=new ai(p,s({color:16777215}),K);D.frustumCulled=!1,D.instanceMatrix.setUsage(Ui),D.count=0,e.add(D);let V=new Dt,W=new Fe,oe=new B(0,1,0),Te=new B;function q(F,J,re,I,ie,we,E,b,O,Y=7){if(!U)return;let ee=z++%K,ye=X[ee]??(X[ee]={});Object.assign(ye,{x:F,y:J,z:re,vx:I,vy:ie,vz:we,color:E,life:b,size:O,gravity:Y,started:Z})}function te(F,J,re,I,[ie,we,E],b=.9,O=null){if(U)for(let Y=0;Y<re;Y++){let ee=O==null?Math.random()*eu:O+(Math.random()-.5)*2.2,ye=I*(.25+Math.random()*.85);q(F,b,J,Math.sin(ee)*ye,1.1+Math.random()*I*.55,Math.cos(ee)*ye,[ie,we,E][Y%3],.18+Math.random()*.46,.026+Math.random()*.12)}}function N(){let F=new pt;e.add(F);let J=a(h,m,F,1),re=a(h,_.blue.shadow,F,1),I=new pt,ie=new pt,we=new pt,E=new pt;F.add(I),I.add(ie),ie.add(we,E);let b=a(S,_.blue.trail,I,6),O=a(S,_.blue.arc,I,7);O.position.set(-.12,-.11,.08),O.scale.set(.42,.5,.84),a(f,v,we);let Y=a(g,T,we);Y.position.y=.045;let ee=a(x,y,we,12);ee.rotation.set(-.95,.18,-.27);let ye=a(u,_.ember.color,E),ve=a(u,_.ember.core,E),pe=a(M,_.ember.arc,E,8),xe=a(M,_.ember.trail,E,7);return{rig:F,shade:J,halo:re,air:I,model:ie,steel:we,magic:E,wake:b,wakeFine:O,shine:ee,body:ye,heart:ve,lip:pe,flare:xe}}function G(){let F=r(iS,{time:{value:0},phase:{value:0},fade:{value:1},color:{value:new Fe}});return{surface:a(l,F,e,3),material:F,lastEmission:-1}}function P(){let F=r(rS,{time:{value:0},opacity:{value:1},color:{value:new Fe(10287103)}});F.side=Yi;let J=a(d,F,e,9),re=a(c,s({color:10287103,transparent:!0,opacity:.78,depthWrite:!1,side:Ut}),e,4);return{surface:J,underlay:re,material:F}}function ce(){let F=new pt;e.add(F);let J=a(w,o(16777215,16777215),F,9),re=a(w,o(16777215,16777215),F,10),I=a(c,s({color:16777215,transparent:!0,depthWrite:!1,side:Ut}),F,5),ie=a(c,s({color:16777215,transparent:!0,depthWrite:!1,side:Ut}),F,4),we=a(x,y,F,11);return{node:F,sweep:J,edge:re,rim:I,shimmer:ie,ray:we,type:"",duration:0,started:-10}}function fe(F){let{type:J,kind:re,x:I,z:ie,seat:we}=F,E=F.angle??0,b=F.r??1,O=Object.hasOwn(Qi,re)?re:we===1?"coral":"blue",ee=Qi[J==="parry"?"blue":O],ye=Q++%36,ve=k[ye]??(k[ye]=ce()),pe=J==="hit"||J==="break"||J==="ko",xe=J==="slash"||J==="dash",Re=Math.max(xe?1.35:.68,b);Object.assign(ve,{type:J,started:Z,duration:J==="ko"?.83:J==="blast"?.6:J==="steam"?.65:xe?.33:.41,radius:Re,angle:E}),ve.node.position.set(I,.038,ie),ve.node.rotation.y=E,ve.node.visible=!0,ve.sweep.visible=xe,ve.edge.visible=xe,ve.rim.visible=J!=="dash",ve.shimmer.visible=J!=="dash"&&J!=="slash",ve.ray.visible=pe||J==="parry"||J==="cast"||J==="blast",ve.sweep.material.uniforms.color.value.setHex(ee[0]),ve.sweep.material.uniforms.core.value.setHex(ee[1]),ve.edge.material.uniforms.color.value.setHex(ee[1]),ve.edge.material.uniforms.core.value.setHex(ee[2]),ve.rim.material.color.setHex(ee[1]),ve.shimmer.material.color.setHex(ee[0]),ve.sweep.rotation.y=J==="dash"?Math.PI:0,ve.edge.rotation.y=ve.sweep.rotation.y-.12,ve.edge.position.y=.14,ve.ray.position.y=pe?1.1:.62,ve.ray.rotation.set(-.79,-E,.27),J==="steam"?te(I,ie,28,4,[11394266,14151403,16056312],.28):te(I,ie,J==="ko"||J==="blast"?40:J==="parry"?23:xe?15:13,J==="ko"||J==="blast"?7:J==="break"?5.6:4.5,ee,xe?.6:.9,J==="slash"?E:null)}function Me(F){let J=0;for(let re of F.slice(0,48)){let I=A[J]??(A[J]=N());J++;let ie=re.kind==="steel",we=ie?re.seat===1?"coral":"blue":eS[re.kind]??"gale",E=_[we],b=Math.atan2(re.vx,re.vz),O=Z*(ie?18:8)+re.id,Y=1+(ie?.012:.11)*Math.sin(O),ee=ie?Math.max(.62,re.r*2.2):Math.max(.54,re.r);if(I.rig.visible=!0,I.rig.position.set(re.x,0,re.z),I.rig.rotation.y=b,I.shade.position.set(.14,.034,.055),I.shade.scale.set(ee*.95,1,ee*.66),I.halo.position.set(0,.032,0),I.halo.scale.set(ee*1.26,1,ee*.95),I.halo.material=E.shadow,I.air.position.y=Y,I.wake.visible=I.wakeFine.visible=H,I.wake.material=E.trail,I.wakeFine.material=E.arc,I.wake.scale.set(ie?.67:ee*1.2,1,ie?.87:1.13),I.wake.rotation.z=Math.sin(O)*.18,I.model.scale.setScalar(ee),I.model.rotation.set(0,0,0),I.steel.visible=ie,I.magic.visible=!ie,ie){I.steel.rotation.set(.13+.08*Math.sin(O),O,.19);let ye=Math.pow(Math.abs(Math.sin(O*.42)),11);I.shine.position.set(.023,.079,.76),I.shine.scale.set(.19+ye*.27,.13+ye*.19,1)}else{let ye=re.kind==="wave",ve=re.kind==="fire";if(I.body.visible=ve,I.heart.visible=!ye,I.body.material=E.color,I.body.scale.set(.79,.88,1.02),I.body.rotation.set(O*.59,-O*.38,O*.14),I.heart.material=E.core,I.heart.position.set(0,.04,ve?.38:0),I.heart.scale.setScalar(ve?.66:.48),I.heart.rotation.set(O,-O*.54,0),I.lip.material=E.arc,I.lip.scale.set(ye?1.46:.92,1,ye?.77:.89),I.lip.rotation.set(ye?-.3:O*.77,ye?.02:O,.15),I.flare.material=E.trail,I.flare.scale.set(ye?1.25:1.12,1,ye?.68:1),I.flare.position.set(.08,-.09,ye?-.41:-.27),I.flare.rotation.set(ye?-.42:-O*.89,ye?.12:-O,.27),Math.floor(Z*40+re.id)!==I.dustStep){I.dustStep=Math.floor(Z*40+re.id);let[pe,xe]=Qi[we];q(re.x+(Math.random()-.5)*ee,Y,re.z,-re.vx*.22,ve?1.47:.53,-re.vz*.22,Math.random()>.6?xe:pe,.32,ee*.17,ve?-1.5:1.2)}}}for(let re=J;re<A.length;re++)A[re].rig.visible=!1}function Se(F){let J=0;for(let re of F.slice(0,22)){let I=R[J]??(R[J]=G());J++;let ie=tS[re.kind],we=["ember","tide","gale","coral"][ie]??"coral",E=mg(re.life/(re.maxLife||1)),b=re.r||1;if(I.surface.position.set(re.x,.028,re.z),I.surface.scale.set(b,1,b),I.surface.visible=!0,I.material.uniforms.phase.value=ie??3,I.material.uniforms.time.value=Z+re.id*.57,I.material.uniforms.fade.value=ie===3?E:Math.min(1,E*4.8),I.material.uniforms.color.value.setHex(Qi[we][1]),(ie===0||ie===2)&&Z>I.lastEmission+.044){I.lastEmission=Z;for(let O=0;O<3;O++){let Y=Z*4+Math.random()*eu,ee=b*(.36+Math.random()*.57),ye=ie===0?.49:2.25;q(re.x+Math.sin(Y)*ee,.06,re.z+Math.cos(Y)*ee,Math.cos(Y)*ye,.92+Math.random()*2,-Math.sin(Y)*ye,Qi[we][O],.42+Math.random()*.25,.045+Math.random()*.068,-1.7)}}}for(let re=J;re<R.length;re++)R[re].surface.visible=!1}function ae(F){for(let J=0;J<F.length;J++){let re=F[J],I=L[J]??(L[J]=P()),ie=re.guard>0&&re.hp>0;if(I.surface.visible=ie,I.underlay.visible=ie,ie){let we=Math.sin(Z*25)*.045,E=re.kind==="gale"?Qi.gale[1]:Qi.blue[1];I.surface.position.set(re.x,1.06,re.z),I.surface.scale.set(1.3+we,1.42+we,1.3+we),I.surface.rotation.y=Z*2,I.material.uniforms.color.value.setHex(E),I.material.uniforms.opacity.value=.68+we*2,I.material.uniforms.time.value=Z,I.underlay.position.set(re.x,.04,re.z),I.underlay.scale.set(1.18+we,1,1.18+we),I.underlay.material.color.setHex(E)}if(U&&re.dash>0&&re.hp>0&&Z>(I.dashStep??-1)+.027){I.dashStep=Z;let we=re.angle??0,E=Qi[re.kind]??Qi.blue;for(let b=0;b<6;b++){let O=(Math.random()-.5)*1.4;q(re.x+Math.cos(we)*O,.2+Math.random()*1.4,re.z-Math.sin(we)*O,-Math.sin(we)*12,.4,-Math.cos(we)*12,E[b%3],.2+Math.random()*.11,.12,0)}}}for(let J=F.length;J<L.length;J++)L[J].surface.visible=!1,L[J].underlay.visible=!1}function se(){for(let F of k){let J=mg((Z-F.started)/F.duration);if(F.node.visible=J<1,!F.node.visible)continue;let re=1-(1-J)**3,I=1-J;F.sweep.scale.set(F.radius*(.59+re*.44),1,F.radius*(.43+re*.53)),F.edge.scale.set(F.radius*(.61+re*.48),.95,F.radius*(.46+re*.56)),F.sweep.material.uniforms.opacity.value=I**1.35,F.edge.material.uniforms.opacity.value=I**1.7*.92,F.sweep.material.uniforms.time.value=Z,F.edge.material.uniforms.time.value=Z;let ie=F.radius*(.29+re*1.12);F.rim.scale.set(ie,1,ie),F.shimmer.scale.set(ie*.81,1,ie*.81),F.rim.material.opacity=I**1.9*.73,F.shimmer.material.opacity=I**1.55*.37,F.shimmer.position.y=.012,F.ray.visible=F.ray.visible&&J<.32,F.ray.scale.setScalar(F.radius*(.1+Math.sin(Math.PI*J*2.6)*.49)),F.node.rotation.y=F.angle+(F.type==="slash"?-.18+re*.38:0)}}function le(){let F=0;for(let J of X){let re=Z-J.started;if(re<0||re>J.life)continue;let I=1-re/J.life,ie=J.size*Math.min(1,I*2.9);V.position.set(J.x+J.vx*re,Math.max(.044,J.y+J.vy*re-.5*J.gravity*re**2),J.z+J.vz*re),Te.set(J.vx,J.vy-J.gravity*re,J.vz).normalize(),V.quaternion.setFromUnitVectors(oe,Te),V.scale.set(ie*.52,ie*(1.43+Math.hypot(J.vx,J.vz)*.15),ie*.52),V.updateMatrix(),D.setMatrixAt(F,V.matrix),D.setColorAt(F,W.setHex(J.color).multiplyScalar(.43+I*.57)),F++}D.count=F,D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0)}function de(F,J){let re=Number.isFinite(J)?J:Z;if(Z===0&&re>.2){for(let I of k)I.started===0&&(I.started=re);for(let I of X)I.started===0&&(I.started=re)}Z=re;for(let I of Object.values(_))I.trail.uniforms.time.value=Z,I.arc.uniforms.time.value=Z;Me(F.shots??[]),Se(F.zones??[]),ae(F.actors??[]),se(),le()}function _e(){e.removeFromParent(),D.dispose();for(let F of t)F.dispose();t.clear(),e.clear()}function me(F){U=F.particles,H=F.trails,U||(X.length=0,z=0,D.count=0)}return{update:de,burst:fe,dispose:_e,setQuality:me}}var xg=[6946806,16741974];function _g(n,e){let t=new Xh({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"}),i=new ka,s=new Hs(-15,15,8.4375,-8.4375,.1,80);i.background=new Fe(1648169);let r=new Do(16768941,2.05);r.position.set(-10,17,6),r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-18,right:18,top:16,bottom:-16,near:1,far:46}),r.shadow.normalBias=.022,r.shadow.bias=-4e-4,r.castShadow=!0;let o=new sl(14872831,11703442,1.85),a=new Do(16768423,1.1);a.position.set(5,5,-8),i.add(r,o,a),t.shadowMap.type=Cr;let l=e.getContext("2d"),c=Km(i),h=Wm(i),d=[],u=[],f=new B,g=new oi(new B(0,1,0),0),x=new ol,p=Um(i),m=(P,ce=1)=>new St({color:P,opacity:ce,transparent:!0,depthWrite:!1});function v(P,ce,fe,Me){let Se=new ft(new qi(P,ce,48),m(fe,Me));return Se.rotation.x=-Math.PI/2,Se}for(let P=0;P<2;P++){let ce=new pt,fe=new ft(new Xa(.17,.34,3),m(xg[P]));fe.rotation.x=Math.PI/2,fe.position.set(0,.01,1.09);let Me=v(0,.82,789017,.46);Me.scale.y=.76,ce.add(Me,v(.82,.88,xg[P],.94),fe),u.push(ce),i.add(ce)}let T=new pt;T.add(v(.57,.63,16768627,.94));let y=new ft(new En(.44),new kn({color:16767850,emissive:16752384,emissiveIntensity:.7,flatShading:!0}));T.add(y),i.add(T);let S,M,w,_=-1,A=[],R=0,L=0,k={tier:"high",shadows:!0,seals:!0,particles:!0,trails:!0,shake:!0};function X(){let P=n.clientWidth,ce=n.clientHeight,fe=Math.min(devicePixelRatio,{high:1.65,medium:1.25,low:1}[k.tier],{high:1830,medium:1440,low:1120}[k.tier]/Math.max(P,1));t.setSize(Math.max(1,Math.round(P*fe)),Math.max(1,Math.round(ce*fe)),!1);let Me=Math.max(16.8,29.2*ce/P),Se=Me*P/ce;s.left=-Se/2,s.right=Se/2,s.top=Me/2,s.bottom=-Me/2,s.updateProjectionMatrix()}function U(P){k=P,P.seals||h.reset(),P.shake||(R=0),c.setQuality(P),w?.setQuality(P),M?.setQuality(P),t.shadowMap.enabled!==P.shadows&&(t.shadowMap.enabled=P.shadows,i.traverse(ce=>{ce.material&&(ce.material.needsUpdate=!0)})),X()}function H(){h.reset(),M?.dispose(),w?.dispose(),w=pg(i),w.setQuality(k),M=gg(i),M.setQuality(k),A=[],R=0}let Z=0,z=0;function Q(P){_!==P.variant&&(S?.dispose(),_=P.variant,o.intensity=_===1?1.37:1.85,r.color.set([16768941,12377343,16774632,13818879][_]),r.intensity=_===1?1.49:2.05,S=P.variant===3?Zm(i,P.obstacles):hg(i,P.obstacles,P.variant));for(let ce of d)ce.dispose();d.splice(0,2,...P.actors.map(ce=>(yt[ce.kind]?Hm:rg)(i,ce.kind,ce.seat))),Z=0,z=0,s.zoom=1,s.updateProjectionMatrix(),H()}let K=(P,ce,fe)=>(f.set(P,ce,fe).project(s),[(1+f.x)*e.width/2,(1-f.y)*e.height/2]),D=0,V=0;function W(P,ce){let fe=n.getBoundingClientRect();return x.setFromCamera({x:(P-fe.left)/fe.width*2-1,y:1-(ce-fe.top)/fe.height*2},s),x.ray.intersectPlane(g,f),{x:f.x-D,z:f.z-V}}let oe={interrupt:"\u6253\u65AD",block:"\u683C\u6321",backstab:"\u80CC\u523A",pierce:"\u7A7F\u900F",slam:"\u649E\u5899",feint:"\u64A4\u62DB",vault:"\u817E\u7A7A",drop:"\u51FB\u843D",evade:"\u95EA\u907F",parry:"\u5F39\u53CD",break:"\u7834\u969C",heal:"\u56DE\u751F",steam:"\u84B8\u6C7D",ultimate:"\u5965\u4E49"};function Te(P,ce){if((P.type==="ultimate"||P.type==="loose"&&P.heavy||P.type==="swing"&&P.action==="spell")&&k.seals&&ce&&h.start(P),yt[P.kind]&&P.action&&["throw","slash","cast"].includes(P.type)||["through","reprisal","miss"].includes(P.type))return;if(["moon","shatter","fuse"].includes(P.type)){M.burst({...P,type:P.type==="fuse"?"blast":"parry"});return}if(P.type==="purify")w.burst({...P,type:"lens"});else if(P.type==="awaken")w.burst({...P,type:"hammer"});else if(P.type==="cross")k.trails&&M.burst({...P,type:"dash"}),M.burst({...P,...P.end,type:"dash"});else if(P.type==="block"||P.type==="slam")M.burst({...P,type:P.type==="block"?"parry":"hit"});else if(P.type==="loose")P.heavy&&M.burst({...P,type:"cast"});else if(P.type==="swing"){let Me=ze(P,P.action);Me.shape==="line"&&Me.shove&&M.burst({...P,type:"dash",r:1.3}),Me.shape==="arc"&&!Me.ground&&M.burst({...P,type:"slash"}),Me.shape==="line"&&!Me.shove&&w.burst({...P,type:"punch",length:Me.reach,r:Me.width}),(Me.ground||Me.shape==="circle")&&w.burst({...P,type:P.kind==="breaker"?"hammer":"lens"})}else P.type==="plume"?w.burst({...P,type:"nest"}):P.type==="vent"||P.type==="shift"?w.burst({...P,type:P.type==="vent"?"hammer":"lens"}):P.type==="slash"&&P.kind==="forge"?w.burst({...P,type:"punch",length:2.3,r:1.35}):a0.has(P.type)?w.burst(P):["throw","ward","heal","ultimate","backstab","pierce","feint"].includes(P.type)||M.burst(P);ce&&k.shake&&(R=Math.max(R,{slam:.14,block:.045,backstab:.1,parry:.095,ko:.22,blast:.15,rail:.12,hammer:.19,punch:.08,echo:.16,hit:P.amount>=15?.09:.025}[P.type]||0));let fe=P.source==="nest"?"\u62C6\u5DE2":oe[P.type]||(P.amount?"\u2212"+P.amount:"");fe&&A.push({...P,label:fe,life:.66})}function q(P,ce,fe,Me,Se){l.font="900 "+Me+"px system-ui",l.textAlign="center",l.lineWidth=4,l.lineJoin="round",l.strokeStyle="#12141fb3",l.strokeText(P,ce,fe),l.fillStyle=Se,l.fillText(P,ce,fe)}let te={actors:[],shots:[],zones:[]},N=new Set(["orb","arrow","crane","ray","slug","feather"]);function G(P,ce,fe,Me=!1,Se=null,ae=[],se=null,le){L+=ce,R*=Math.exp(-ce*18);let de=Math.sin(L*237)*R,_e=Math.cos(L*283)*R,[me,F]=P.actors,J=Me?Math.min(1.54,25/(Math.abs(me.x-F.x)+7),16/(Math.abs(me.z-F.z)*.83+6)):1,re=1-Math.exp(-ce*3),I=(ie,we)=>ie+(we-ie)*re;Z=I(Z,Me?(me.x+F.x)/2:0),z=I(z,Me?(me.z+F.z)/2:0),s.zoom=I(s.zoom,Math.max(1,J)),s.updateProjectionMatrix(),D=de,V=_e,s.position.set(Z+de,22,14.45+z+_e),s.lookAt(Z+de,0,-.55+z+_e),s.updateMatrixWorld(),S.update(L,P.obstacles),h.update(ce),te.shots.length=0,te.zones.length=0,te.actors=P.actors;for(let ie of P.shots)N.has(ie.kind)||te.shots.push(ie);for(let ie of P.zones)ca.has(ie.kind)||te.zones.push(ie);M.update(te,L),w.update(P,L),c.update(P,L);for(let[ie,we]of P.actors.entries())d[ie].update(we,L,k.trails),u[ie].visible=we.hp>0,u[ie].position.set(we.x,.032,we.z),u[ie].rotation.y=we.angle;T.visible=!!P.pickup,P.pickup&&(T.position.set(P.pickup.x,.05,P.pickup.z),y.position.y=.88+.17*Math.sin(L*5),y.rotation.y=L*2.8),p(P),t.render(i,s),l.clearRect(0,0,e.width,e.height),P.vault&&Nm(P,l,K,q),yt[me.kind]&&D0(P,l,K,q,Se,le);for(let ie of P.zones){if(!["vortex","warning","hammer","lens","nest"].includes(ie.kind))continue;let[we,E]=K(ie.x,.06,ie.z),b=K(ie.x+ie.r,.06,ie.z)[0]-we,O=K(ie.x,.06,ie.z+ie.r)[1]-E;l.save(),l.lineWidth=ie.life<.38?5:3,l.strokeStyle=ie.life<.38?"#fff9d9":"#ffc76b",l.beginPath(),l.ellipse(we,E,b,O,0,-Math.PI/2,Math.PI*(2*ie.life/ie.maxLife-.5)),l.stroke(),l.restore()}for(let ie of P.actors){if(ie.hp<=0)continue;let[we,E]=K(ie.x,yt[ie.kind]?3+(ie.height||0):2.7,ie.z);P.actors[1-ie.seat].featherUntil>=P.tick&&q("\u7FBD\u5370",we+56,E+1,17,"#93ffe5");let b=ie.seat?"#ff8369":"#61fff3";if(ie.guard>0&&!yt[ie.kind]){let[O,Y]=K(ie.x,1,ie.z);l.save(),l.beginPath(),l.arc(O,Y,e.width*s.zoom*.046,-Math.PI/2,Math.PI*(2*ie.guard/.32-.5)),l.lineWidth=4,l.strokeStyle="#ffedaa",l.stroke(),l.restore()}if(l.fillStyle="#091419dd",l.fillRect(we-33,E-7,66,10),l.fillStyle=b,l.fillRect(we-31,E-5,62*ie.hp/ie.maxHp,6),ie.kind==="forge"){l.fillStyle=ie.heat===2?"#ffd360":"#fa834f";for(let O=0;O<(ie.heat??0);O++)l.fillRect(we-30+O*32,E+5,28,5)}q(ie.comboUntil>=P.tick?"\u63A5\u62F3":ie.stun?"\u786C\u76F4":ie.slow?"\u7F13\u901F":ie.guard?"\u53CD":"P"+(ie.seat+1),we,E-13,16,b)}if(se){let ie=P.actors[0],we=se.angle,E=(O,Y=0)=>K(ie.x+Math.sin(we+Y)*O,.075,ie.z+Math.cos(we+Y)*O);l.save(),l.beginPath(),l.moveTo(...E(1.55)),l.lineTo(...E(1.03,.26)),l.lineTo(...E(1.14)),l.lineTo(...E(1.03,-.26)),l.closePath(),l.lineWidth=3,l.strokeStyle="#06181f",l.stroke(),l.fillStyle="#96fff6",l.fill();let b=ze(ie,"slash").near?"slash":ze(ie,"spell").near?"spell":null;if(b&&!Se&&!ie.action&&!ie.stun&&!ie.dash&&!ie.cd[b]){let O=ze(ie,b),Y=ss(P,ie,O,b,we,se.distance,!0),ee=Y.target??Y.landing,[ye,ve]=K(ee.x,.08,ee.z);l.strokeStyle="#88f2e7",l.lineWidth=2.5,l.beginPath(),l.ellipse(ye,ve,15,12,0,0,Math.PI*2),l.stroke(),l.beginPath(),l.arc(ye,ve,3.5,0,Math.PI*2),l.fill(),q(O.name+(se.distance===O.near?" \xB7 \u8FD1":" \xB7 \u8FDC"),Math.max(55,Math.min(ye,e.width-55)),Math.min(ve+35,e.height-100),17,"#a6fff5")}l.restore()}if(ae.length){let ie=P.actors[0],we=ae.at(-1),[E,b]=K(we.x,.05,we.z);l.save(),l.strokeStyle="#8cf1b6",l.lineWidth=3,l.setLineDash([5,9]),l.beginPath(),l.moveTo(...K(ie.x,.05,ie.z));for(let O of ae)l.lineTo(...K(O.x,.05,O.z));l.stroke(),l.setLineDash([]),l.translate(E,b),l.fillStyle="#0e442ca8",l.beginPath(),l.ellipse(0,0,22,16,0,0,2*Math.PI),l.fill(),l.stroke(),l.beginPath(),l.moveTo(-9,-8),l.lineTo(0,2),l.lineTo(9,-8),l.stroke(),l.restore()}if(fe){let[ie,we]=K(fe.x,.05,fe.z),E=P.actors[0];if(!Se&&!E.action&&!E.dash&&yt[E.kind]){let Y=ze(E,"slash").shape==="jump"||ze(E,"slash").shape==="cross"?"slash":ze(E,"spell").shape==="target"?"spell":null;if(Y&&!E.cd[Y]){let ee=ze(E,Y),ye=Math.atan2(fe.x-E.x,fe.z-E.z),ve=ss(P,E,ee,Y,ye,Math.hypot(fe.x-E.x,fe.z-E.z),!0),pe=ve.target??ve.landing;if(Math.hypot(pe.x-fe.x,pe.z-fe.z)>.48){let[xe,Re]=K(pe.x,.08,pe.z);l.save(),l.beginPath(),l.ellipse(xe,Re,21,16,0,0,Math.PI*2),l.strokeStyle="#8af7ed",l.lineWidth=2.8,l.stroke(),q(ee.name+"\u843D\u70B9",xe,Re+37,17,"#a6fff5"),l.restore()}}}let[b,O]=K(E.x,.04,E.z);l.save(),l.lineWidth=1.6,l.strokeStyle="#fff7d999",l.setLineDash([5,9]),l.beginPath(),l.moveTo(b,O),l.lineTo(ie,we),l.stroke(),l.strokeStyle="#fffbe1",l.setLineDash([]),l.lineWidth=2.4,l.beginPath(),l.arc(ie,we,12,0,Math.PI*2);for(let Y=0;Y<4;Y++){let ee=Math.cos(Y*Math.PI/2),ye=Math.sin(Y*Math.PI/2);l.moveTo(ie+ee*8,we+ye*8),l.lineTo(ie+ee*19,we+ye*19)}l.stroke(),l.restore()}for(let ie of P.marks){let we=P.actors[ie.seat],[E,b]=K(ie.x,.28,ie.z),[O,Y]=K(we.x,.28,we.z);if(l.save(),l.globalAlpha=Math.min(.88,ie.life*2),l.strokeStyle=ie.seat?"#ff957a":"#92fff8",we.kind==="prism"||we.kind==="flock")l.strokeStyle=we.kind==="prism"?"#edbcff":"#8cffe0",l.lineWidth=3,l.beginPath(),l.arc(E,b,20,-Math.PI*.5,Math.PI*(ie.life*.5-.5)),l.stroke();else if(!we.cd.recall){let ee=P.actors[1-ie.seat],ye=we.x-ie.x,ve=we.z-ie.z,pe=((ee.x-ie.x)*ye+(ee.z-ie.z)*ve)/(ye*ye+ve*ve),xe=pe>0&&pe<1&&Math.hypot(ee.x-ie.x-pe*ye,ee.z-ie.z-pe*ve)<.91;xe&&(l.strokeStyle="#ffe89b"),l.setLineDash(xe?[10,4]:[4,10]),l.lineWidth=xe?2.6:1.3,l.beginPath(),l.moveTo(E,b),l.lineTo(O,Y),l.stroke()}l.setLineDash([]),l.translate(E,b),l.rotate(L*1.7),l.lineWidth=2.3,l.fillStyle="#15202f",l.beginPath();for(let ee=0;ee<8;ee++){let ye=ee%2?5:14;l.lineTo(Math.cos(ee*Math.PI/4)*ye,Math.sin(ee*Math.PI/4)*ye)}l.closePath(),l.fill(),l.stroke(),l.restore()}if(P.pickup){let[ie,we]=K(P.pickup.x,1.75,P.pickup.z);q("\u56DE\u751F",ie,we,17,"#ffdf86")}for(let ie of A){let[we,E]=K(ie.x,1.95,ie.z);l.globalAlpha=Math.min(1,ie.life*5),q(ie.label,we+12,E-110*(.66-ie.life),ie.amount?24:31,ie.type==="hit"?"#fff7df":"#ffe08a"),ie.life-=ce}l.globalAlpha=1,A=A.filter(ie=>ie.life>0)}return new ResizeObserver(X).observe(n),U(k),{setup:Q,target:W,burst:Te,draw:G,setQuality:U,resize:X,resetEffects:H}}var di=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Xn=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),tu={balanced:{name:"\u5747\u8861",tip:"\u8FDC\u8FD1\u5207\u6362\uFF0C\u6309\u5C40\u52BF\u4E89\u593A\u8865\u7ED9\u3002"},rush:{name:"\u8FFD\u5200",tip:"\u8D34\u8FD1\u62D4\u5200\uFF0C\u501F\u95EA\u6B65\u8FFD\u51FB\u3002"},kite:{name:"\u6E38\u51FB",tip:"\u6A2A\u79FB\u62C9\u5F00\u8DDD\u79BB\uFF0C\u7528\u98DE\u5203\u538B\u5236\u3002"},counter:{name:"\u53CD\u6253",tip:"\u7559\u5F39\u53CD\u63A5\u62DB\uFF0C\u4F3A\u673A\u6536\u5203\u548C\u8FD1\u8EAB\u60E9\u7F5A\u3002"}},dd=n=>[16,8,5][n];function yg(n,e,t=1,i="balanced"){let{actors:s,tick:r,shots:o,zones:a,obstacles:l,pickup:c}=n,h=s[e],d=s[1-e],u=di(h,d);if(t===-1)return{};let f=dd(t),g=Math.floor(r/f),x=(n.seed??0)%1009/1009*Math.PI*2,p=Math.sin(r*Jt*1.65+e*2.3+x)>0?1:-1,m=Math.sin(g*2.57+e*3.17+x)*[.34,.13,.035][t],v=Math.min(.52,i==="rush"&&u<3.2?.06:u/16)*[0,.58,.83][t],T=Xn(h,{x:d.x+d.vx*v,z:d.z+d.vz*v})+m;if(yt[h.kind])return aS(n,h,d,i,T,u,p,g,t);let y=h.kind==="forge",S=h.kind==="flock",M=h.kind==="prism",w=y?2.3:S?7.6:M?8:h.kind==="gale"?4.6:h.kind==="tide"?7:6,_=Math.cos(r*.039+e+x)>.43,A=i==="rush",R=i==="kite",L=i==="counter",k=L&&(d.stun>0||d.cd.guard>1.3&&!d.guard),X=y&&u>7?4.9:A?h.cd.slash>.25||d.guard?4.6:1.9:R?9.6:L?k?1.65:5.1:_?1.5:w,U=c&&h.hp<h.maxHp-8?c:d,H=o.find(Se=>{if(Se.seat===e)return!1;let ae=h.x-Se.x,se=h.z-Se.z,le=Math.hypot(Se.vx,Se.vz),de=(ae*Se.vx+se*Se.vz)/(le*le);return de>0&&de<(L?[.15,.25,.29][t]:[.08,.19,.255][t])&&Math.abs(ae*Se.vz-se*Se.vx)/le<.75+Se.r}),Z=a.some(Se=>Se.seat!==e&&Se.kind!=="nest"&&(Se.kind==="rail"?kl(Se,h):di(Se,h)<Se.r+.38)),z=a.find(Se=>Se.kind==="nest"&&Se.seat!==e&&di(Se,h)<2.7&&Se.life>.1),Q=-1/0,K=0,D=0;for(let Se=0;Se<16;Se++){let ae=Se*Math.PI/8,se=Math.sin(ae),le=Math.cos(ae),de={x:h.x+se*1.5,z:h.z+le*1.5};if(Math.min(ln[0]-.48-Math.abs(de.x),ln[1]-.48-Math.abs(de.z))<-.05)continue;let me=-Math.abs(di(de,U)-(U===d?X:0));me+=p*Math.sin(ae-Xn(h,d))*(U===d?A?.76:R?1.3:.82:.1),di(de,d)<1.1&&u<2.5&&(me-=3);for(let F of l)F.hp>0&&di(de,F)<F.r+.65&&(me-=5);for(let F of a)F.seat===e||F.kind==="nest"||(F.kind==="rail"?kl(F,de)&&(me-=9):di(F,de)<F.r+.3&&(me-=6-di(F,de)));H&&(me+=2*Math.abs(Math.sin(ae-Xn(h,H)))),me>Q&&(K=se,D=le,Q=me)}let V=r>=[42,27,17][t],W=V&&(g+e*3)%[6,3,6][t]<(t===0?1:t===1?2:5),oe=!!((W||L&&V&&t>0)&&(H||d.attack>.16&&u<3.2)&&!h.cd.guard),Te=A||k||!R&&!L&&_,q=!oe&&(!A||!d.guard&&h.cd.slash<.18)&&V&&Te&&u>3.9&&u<6.3&&t>0,te=!oe&&W&&(Z||!!H||R&&u<3.1),N=t>0&&n.marks.some(Se=>{if(Se.seat!==e||di(h,Se)<u)return!1;let ae=Xn(h,d)-Xn(h,Se);return Math.cos(ae)>0&&Math.abs(Math.sin(ae))*u<.82}),G=n.marks.filter(Se=>Se.seat===e),P=y?h.heat===2&&u<3.7&&!d.guard&&!(h.comboUntil>=r):M?G.length>0&&(Z||!!H||u<3)&&di(G[0],d)>4:S?G.length===2||G.some(Se=>Se.life<1):N;q&&A&&!h.cd.dash&&!te&&(K=Math.sin(T),D=Math.cos(T));let ce=!!z&&u>3&&!h.cd.slash&&!H,fe=y&&h.comboUntil>=r&&u<2.95,Me=y?u<6.4&&u>2.3&&!d.guard:S?u<13:u<13&&u>(A&&h.cd.slash>0?1.4:2);return{x:K,z:D,angle:ce?Xn(h,z):T,distance:u,recall:P,fire:V&&(!y||u<8.5)&&u>(A?h.cd.slash>.1?1.15:2.7:L?4.2:2.45)&&(!(A||L)||!d.guard)&&(t>0||g%3===0),slash:V&&(ce||fe||u<2.7&&!((L||A)&&d.guard)),guard:oe,dash:!!(te||q&&(A||k||W)),spell:V&&Me&&!ce&&!fe&&(t>0||g%5===1),ult:V&&!fe&&!ce&&u<(y?3.8:11)&&h.energy>=100}}function aS(n,e,t,i,s,r,o,a,l){let c=e.kind==="arcanist",h=e.kind==="duelist",d=e.kind==="breaker",u=e.kind==="ranger",f=e.kind==="shade",g=e.kind==="warden",x=i==="kite"?.78:i==="rush"?.07:.31,p=r>(c?i==="rush"?4:8:h?1.95:2.7)?1:c?-.8:.1;(e.stun||e.action)&&(p*=.65);let m={x:Math.sin(s)*p+Math.cos(s)*o*x,z:Math.cos(s)*p-Math.sin(s)*o*x,angle:s,distance:r};if(u||f||g){let w=r>(u?i==="rush"?5:9.5:f?1.65:2.35)?1:u?-.8:.05,_=f&&ei(t,Xn(t,e))?1.15:x;m.x=Math.sin(s)*w+Math.cos(s)*_*o,m.z=Math.cos(s)*w-Math.sin(s)*_*o,(f||g)&&(Math.abs(e.x)>ln[0]-.75&&e.x*m.x>0&&(m.x=-Math.sign(e.x)*.65),Math.abs(e.z)>ln[1]-.75&&e.z*m.z>0&&(m.z=-Math.sign(e.z)*.65)),u&&(Math.abs(e.x)>10&&e.x*m.x>0&&(m.x=-Math.sign(e.x)*.4),Math.abs(e.z)>5.45&&e.z*m.z>0&&(m.z=-Math.sign(e.z)*.4))}for(let M of n.obstacles)if(M.hp&&di(e,M)<2.27){let w=e.x-M.x,_=e.z-M.z;if(w*m.x+_*m.z<0){let A=Math.sign(w*m.z-_*m.x)||o;m.x=-_*A+.12*w,m.z=w*A+.12*_}}let v=ze(t);if(e.action||e.dash||e.stun){let M=ti(e);return M==="spell"&&r<5.6?{...m,spell:!0}:M==="slash"&&(r<3.7||v?.ground||t.guard)?{...m,slash:!0}:m}let T=v&&t.action.age<v.wind&&v.wind-t.action.age<=14&&Dn(t,t.action,v,e,.28)&&!["bolt","guard","cross","shield"].includes(v.shape),y=n.shots.some(M=>M.seat!==e.seat&&di(e,M)<4.3&&(e.x-M.x)*M.vx+(e.z-M.z)*M.vz>0),S=(a+Math.floor(n.seed??0)+e.seat*3)%10<[3,i==="counter"?9:i==="rush"?4:7,10][l];if(c&&t.height&&!e.cd.slash&&r<5.2&&v.wind-t.action.age>7)return{...m,slash:!0};if(f&&Bi(t,e)&&r<3&&!e.cd.spell)return{...m,angle:Xn(e,t),spell:!0};if(g&&v?.ground&&!e.cd.spell&&!t.height&&r<5.65&&v.wind-t.action.age>ze(e,"spell").wind)return{...m,spell:!0,angle:Xn(e,t)};if(S&&(T||y)){if(g&&!e.cd.slash&&(y||!v.ground&&v.shape!=="circle"))return{...m,angle:Xn(e,t),slash:!0};if(u&&!e.cd.slash&&T&&!v.air&&v.wind-t.action.age>4)return{...m,slash:!0};if(f&&!e.cd.slash&&T&&r<4.8&&v.wind-t.action.age>10&&v.shape!=="circle")return{...m,angle:Xn(e,t),slash:!0};if(h&&!e.cd.slash&&(!T||!v.ground&&v.shape!=="circle"))return{...m,slash:!0};if(d&&!e.cd.slash&&T&&!v.air&&v.wind-t.action.age>4)return{...m,slash:!0};if(!e.cd.dash)return{...m,dash:!0,x:-Math.sin(s)*.85+o*Math.cos(s),z:-Math.cos(s)*.85-o*Math.sin(s)}}if(u){if(ei(t,Xn(t,e))&&l>0){let M=v.wind-t.action.age,w=e.cd.spell?ze(e,"fire"):ze(e,"spell");if(M>w.wind+Math.max(0,r-1)*50/w.speed-3)return m}if(!e.cd.slash&&r<4.3)return{...m,slash:!0};if(!e.cd.spell&&r<18&&(r>5||t.action)&&!t.guard)return{...m,spell:!0};if(r<17&&!t.guard)return{...m,fire:!0}}else if(f){if(!e.cd.slash&&r<5.85&&(r>3.6||t.action&&e.cd.spell<.35))return{...m,angle:Xn(e,t),slash:!0};if(!t.guard&&!ei(t,Xn(t,e))){if(!e.cd.spell&&r<3.15&&(!t.action||e.cd.slash>.4))return{...m,spell:!0};if(r<2.55)return{...m,fire:!0}}if(!e.cd.dash&&r>6&&r<9&&i==="rush")return{...m,dash:!0}}else if(g){if(t.height)return m;if(!e.cd.spell&&r<5.9&&!t.guard&&(r>3||t.action||a%4===0))return{...m,spell:!0};if(r<3.2&&!t.guard)return{...m,fire:!0};if(!e.cd.dash&&r>6&&r<9&&i==="rush")return{...m,dash:!0}}else if(c){if(!e.cd.slash&&r<4.25&&!(t.kind==="breaker"&&!t.cd.slash&&r>2.8))return{...m,slash:!0};if(!e.cd.spell&&r<=12.5){let M=[0,.22,.38][l],w={x:t.x+M*t.vx,z:t.z+M*t.vz};return{...m,spell:!0,angle:Xn(e,w),distance:di(e,w)}}if(r<14)return{...m,fire:!0}}else{if(!e.cd.spell&&r<(h?6.2:4.8)&&(!d||t.action||t.cd.dash>0||a%3===0))return{...m,spell:!0};if(d&&r<7.2&&!e.cd.slash&&(r>3.4||!v))return{...m,slash:!0};if(r<ze(e,"fire").reach+.1)return{...m,fire:!0};if(!e.cd.dash&&r>5.8&&r<7.6&&i==="rush")return{...m,dash:!0}}return m}var bi=[["J","K","L","Space","Q","E","F"],["F","G","H","Space","R","T","V"],["J","K","L","Enter","U","I","O"]],lS=120,vg=180,iu={wasd:["J","K","L","\u7A7A\u683C"],point:["\u5DE6\u952E","Q","E","\u7A7A\u683C"]},Mg="arena.edgefall.movement";function cS(){try{return globalThis.localStorage?.getItem(Mg)==="point"?"point":"wasd"}catch{return"wasd"}}var hS={fire:"mouse0",slash:"mouse2",guard:"ShiftLeft"},nu={throw:"fire",slash:"slash",ward:"guard",dash:"dash",cast:"spell",ultimate:"ult",recall:"recall"},pd=n=>n.length===1?"Key"+n:n,Xo=n=>n==="Space"?"\u7A7A\u683C":n==="Enter"?"\u56DE\u8F66":n;function bg(n,e,t,i,s=!1,r=()=>!n(),o=!1){let a=s?cS():"wasd",l=Gl(),c=!1,h=new Map,d=new Map,u=()=>s&&a==="point"&&e()!=="local"&&e()!=="watch",f=()=>s&&!o&&a==="wasd"&&e()!=="local"&&e()!=="watch",g=Math.PI/4,x=null,p=null;function m(q){return q.x||q.z?Math.atan2(q.x,q.z):x}function v(q,te=!0){if(!(!s||!r()||e()==="local"||e()==="watch"||!Object.hasOwn(iu,q))&&(X(),a=q,!!te))try{globalThis.localStorage?.setItem(Mg,a)}catch{}}let T=[null,null],y=null,S=null,M=0,w=0,_=new Set,A=new Map,R=[null,null],L=[new Map,new Map];function k(q){if(_.add(q),f()){let G=V(0);["KeyW","KeyA","KeyS","KeyD"].includes(q)?(x=m(G),p=null):x!==null&&h.set(q,{angle:m(G),far:!!(G.x||G.z)})}else s&&e()!=="local"&&y&&h.set(q,D());A.set(q,performance.now());let te=e()==="local",N=te&&q==="Enter"?1:0;if(q===pd(bi[te?N+1:0][3])){let G=V(N);R[N]=G.x||G.z?G:null}}function X(){_.clear(),x=null,p=null,l.clear(),c=!1,h.clear(),d.clear(),T.fill(null),R.fill(null),A.clear();for(let q of L)q.clear();y=null,S=null,M=w=0,z.style.transform=""}window.addEventListener("keydown",q=>{if(!(!n()||q.target?.tagName==="SELECT"||q.metaKey||q.altKey||q.ctrlKey)){if(q.code==="KeyC"){!s&&e()!=="local"&&!q.repeat&&(y=null,i("\u81EA\u52A8\u7784\u51C6"));return}if(u()&&q.code==="KeyS"){l.clear(),c=!1;return}q.repeat||k(q.code),(q.code==="Space"||q.key.startsWith("Arrow"))&&q.preventDefault()}}),window.addEventListener("keyup",q=>{let te=f()&&_.has(q.code)&&["KeyW","KeyA","KeyS","KeyD"].includes(q.code),N=te&&V(0);if(_.delete(q.code),!te)return;let G=V(0);N.x&&N.z&&(p={time:performance.now(),angle:m(N)}),x=G.x||G.z?m(G):p&&performance.now()-p.time<=55?p.angle:m(N)});let U=document.getElementById("world");function H(q){!f()&&n()&&["solo","training","trial"].includes(e())&&q.pointerType==="mouse"&&(y={x:q.clientX,y:q.clientY},c&&u()&&l.set(D()))}U.onpointermove=H,U.onpointerdown=q=>{s&&!f()&&n()&&q.pointerType==="touch"&&e()!=="local"&&e()!=="watch"&&(q.preventDefault(),y={x:q.clientX,y:q.clientY})},U.onmousedown=q=>{if(!(!n()||f()||!["solo","training","trial"].includes(e())||q.button>2||q.sourceCapabilities?.firesTouchEvents)){if(q.preventDefault(),y={x:q.clientX,y:q.clientY},q.button===2&&u()){c=!0,l.set(D());return}k("mouse"+q.button)}},U.oncontextmenu=U.onauxclick=q=>q.preventDefault(),window.addEventListener("mouseup",q=>{_.delete("mouse"+q.button),q.button===2&&(c=!1)}),window.addEventListener("pointercancel",q=>{if(q.pointerType==="mouse"){c=!1;for(let te of[0,1,2])_.delete("mouse"+te)}});let Z=document.getElementById("stick"),z=Z.querySelector("i");function Q(q){if(S!==q.pointerId)return;let te=Z.getBoundingClientRect(),N=te.width*.5,G=(q.clientX-te.left-N)/N,P=(q.clientY-te.top-N)/N,ce=Math.max(1,Math.hypot(G,P));M=G/ce,w=P/ce,z.style.transform="translate("+M*N*.64+"px,"+w*N*.64+"px)"}Z.onpointerdown=q=>{n()&&(Z.setPointerCapture(q.pointerId),S=q.pointerId,y=null,l.clear(),Q(q))},Z.onpointermove=Q,Z.onlostpointercapture=()=>{S=null,M=w=0,z.style.transform=""};function K(q,te){let N;q.onpointerdown=G=>{!n()||f()||(G.preventDefault(),q.setPointerCapture(G.pointerId),N=q.dataset?.skill&&u()?{fire:"KeyJ",slash:"KeyQ",spell:"KeyE",dash:"Space"}[q.dataset.skill]:pd(te),k(N))},q.onlostpointercapture=()=>_.delete(N)}let D=()=>y?t.target(y.x,y.y):null;function V(q){let[te,N,G,P]=q?["ArrowUp","ArrowLeft","ArrowDown","ArrowRight"]:["KeyW","KeyA","KeyS","KeyD"];return{x:Number(_.has(P))-_.has(N)+(q?0:M),z:Number(_.has(G))-_.has(te)+(q?0:w)}}function W(q,te){let N=q.actors[te],G=V(te);if(!te&&f()){let fe=m(G)??Math.round(N.angle/g)*g,Me=ze(N,"slash").near??ze(N,"spell").near;return{...G,angle:fe,distance:!G.x&&!G.z&&Me||30}}let P=!te&&e()!=="local"&&D()||(yt[N.kind]?null:q.actors[1-te]);if(P)return{...G,angle:Math.atan2(P.x-N.x,P.z-N.z),distance:Math.hypot(P.x-N.x,P.z-N.z)};let ce=!u()&&(G.x||G.z);return{...G,angle:ce?Math.atan2(G.x,G.z):N.angle,distance:30}}function oe(q,te){let N=q.actors[te],G=!!yt[N.kind],P=e()==="local",ce=bi[P?1+te:0],fe=W(q,te);if(G){fe.manual=!0;let se=u()&&S==null?l.step(q,N):M0(q,N,fe);fe.x=se.x,fe.z=se.z}let Me=performance.now(),Se=L[te],ae=N.action;if(T[te]&&T[te].action!==ae&&(T[te]=null),pr.forEach(([se],le)=>{let de=u()&&se==="spell"?"KeyE":pd(ce[le]),_e=!te&&!P?u()&&se==="slash"?"KeyQ":hS[se]:void 0;if(G&&!yt[N.kind].skills[se])return;let F=G&&!P&&te===0&&se==="spell"?[de,"KeyL","ShiftLeft","mouse1"]:[de,_e],J=-1/0;for(let I of F)A.has(I)&&A.get(I)>=J&&(J=A.get(I),G&&!P&&h.has(I)?d.set(se,h.get(I)):d.delete(se));G&&ae&&J>=Me-vg&&!N.stun&&!N.cd[se]&&(ze(N).shape==="cross"&&se==="spell"||ze(N).travel&&!ze(N).shove&&ae.age>=ae.wind-2&&se==="slash")&&(T[te]={action:ae,id:se});let re=Math.max(J+(G?vg:lS),Se.get(se)??0);re>0&&re>=Me?Se.set(se,re):Se.delete(se),fe[se]=T[te]?.id===se||Se.has(se)||(le===0||le===1&&!yt[N.kind])&&(_.has(de)||_.has(_e))}),G&&fe.fire&&!Se.has("fire")&&["dash","spell","slash"].some(se=>Se.has(se)&&N.cd[se]*1e3<=Se.get(se)-Me+20)&&(fe.fire=!1),G&&!P){for(let se of d.keys())!Se.has(se)&&T[te]?.id!==se&&d.delete(se);if(d.size){fe.aimPoints={};for(let[se,le]of d)fe.aimPoints[se]=f()?nn(N,le.angle,le.far?30:ze(N,se).near??30):le}}if(G&&fe.dash){let se=fe.aimPoints?.dash??(!P&&D());se?fe.dashAngle=Math.atan2(se.x-N.x,se.z-N.z):R[te]?fe.dashAngle=Math.atan2(R[te].x,R[te].z):fe.dashAngle=fe.angle}return fe}function Te(q){A.clear(),h.clear();for(let{type:te,seat:N,action:G}of q.events){if(!N&&nu[te]){d.delete(nu[te]);let P=G&&ze(q.actors[N],G);(te==="dash"||P?.travel||P?.retreat||P?.shape==="cross"||P?.shape==="jump")&&(l.clear(),c=!1)}nu[te]&&(T[N]=null),L[N]?.delete(nu[te])}if(q.result){T.fill(null);for(let te of L)te.clear()}}return{clear:X,read:oe,connect:K,target:D,end:Te,aim:W,changeMovement:v,clickMove:u,keyboard:f,route:()=>u()?l.route():[],labels:()=>iu[u()?"point":"wasd"],aimMode:()=>u()?"\u53F3\u952E\u79FB\u52A8":"WASD \u516B\u5411",queued:(q,te)=>L[q].has(te)||T[q]?.id===te}}var Sg={loose:[990,150,.16,.095,"triangle"],block:[740,260,.22,.15,"square"],slam:[112,29,.36,.21,"triangle"],cross:[530,1580,.16,.068,"sine"],backstab:[1600,164,.14,.12,"triangle"],pierce:[1660,390,.2,.09,"triangle"],feint:[480,230,.12,.065,"sine"],ray:[1350,360,.19,.085,"sine"],slug:[160,33,.24,.24,"triangle"],feather:[640,1420,.13,.044,"triangle"],vent:[148,24,.52,.23,"triangle"],shift:[380,1880,.28,.085,"sine"],lens:[950,160,.3,.09,"sine"],rail:[1410,54,.58,.12,"sawtooth"],punch:[185,48,.23,.21,"triangle"],hammer:[130,29,.82,.26,"triangle"],echo:[320,43,.41,.18,"sawtooth"],nest:[880,540,.2,.064,"sine"],recall:[390,1480,.21,.08,"triangle"],throw:[850,110,.095,.047,"triangle"],cast:[160,720,.23,.08,"triangle"],slash:[520,60,.19,.06,"sawtooth"],cut:[224,40,.16,.23,"triangle"],hit:[132,30,.18,.24,"triangle"],parry:[1550,1070,.48,.115,"sine"],break:[92,30,.28,.14,"square"],dash:[355,80,.145,.06,"triangle"],ward:[641,1100,.21,.05,"sine"],heal:[540,1080,.44,.075,"sine"],ko:[185,32,.8,.25,"sine"],blast:[123,29,.55,.22,"triangle"],steam:[235,860,.19,.05,"triangle"],ultimate:[240,65,.66,.15,"sawtooth"],start:[97,46,.65,.3,"sine"],tap:[780,465,.065,.055,"sine"]},jt,Tl,tr=!0;function ru(n){if(tr=n,!n||!window.AudioContext){for(let e of qo)e.gain.disconnect(),e.source.stop();qo.clear(),jt?.suspend();return}if(jt??=new AudioContext,jt.resume().catch(()=>{}),!Tl){Tl=jt.createBuffer(1,jt.sampleRate,jt.sampleRate);let e=Tl.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}}function Or(n){if(!tr||!jt||!Sg[n])return;let[e,t,i,s,r]=Sg[n],o=jt.currentTime,a=jt.createGain(),l=jt.createOscillator();if(l.type=r,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(t,o+i),a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(s,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+i),l.connect(a).connect(jt.destination),l.start(),l.stop(o+i),["slash","throw","cut","hit","blast","dash","steam","break","cast"].includes(n)){let c=jt.createBufferSource(),h=jt.createBiquadFilter();h.type="lowpass",h.frequency.value=n==="hit"||n==="blast"?820:4200,c.buffer=Tl,c.connect(h).connect(a),c.start(),c.stop(o+i)}}var wg={duelist:{fire:[["air",1820,2750,.055,.045]],slash:[["sine",620,810,.14,.043]],spell:[["air",1060,3090,.13,.11],["triangle",180,420,.13,.05]]},breaker:{fire:[["air",420,700,.15,.085]],slash:[["triangle",158,290,.18,.082],["air",390,920,.18,.085]],spell:[["triangle",190,104,.26,.1],["air",290,740,.24,.098]]},arcanist:{fire:[["sine",350,610,.12,.06]],slash:[["sine",275,555,.095,.075],["air",500,1120,.1,.07]],spell:[["sine",365,590,.27,.09],["sine",546,884,.22,.038]]},ranger:{fire:[["air",940,615,.088,.07]],slash:[["air",840,2100,.16,.12],["sine",355,170,.12,.035]],spell:[["air",720,1280,.27,.13],["triangle",132,244,.22,.055]]},shade:{fire:[["air",2190,3400,.05,.036]],slash:[["sine",265,136,.14,.068],["air",1100,470,.14,.11]],spell:[["air",2700,950,.092,.12],["sine",430,245,.08,.036]]},warden:{fire:[["air",730,510,.12,.09]],slash:[["triangle",355,128,.18,.083],["air",1370,440,.12,.14]],spell:[["triangle",107,197,.23,.082],["air",460,680,.2,.12]]}},uS={duelist:{fire:[["air",2900,1180,.086,.15]],spell:[["air",3250,1320,.14,.19],["triangle",310,140,.11,.068]]},breaker:{fire:[["air",1380,475,.17,.16],["triangle",190,90,.13,.073]],slash:[["air",840,210,.21,.25],["triangle",135,51,.25,.18]],spell:[["air",1e3,280,.26,.25],["triangle",175,46,.3,.18]]},arcanist:{slash:[["sine",720,139,.21,.14],["air",1560,315,.19,.14]],spell:[["air",2360,360,.29,.24],["triangle",202,55,.28,.16]]},shade:{fire:[["air",3780,1900,.086,.13]],spell:[["air",3700,850,.13,.15],["sine",340,153,.095,.071]]},warden:{fire:[["air",920,460,.13,.13],["triangle",173,80,.12,.08]],spell:[["air",1490,500,.19,.2],["triangle",222,100,.16,.11]]}},er={arrow:[["triangle",660,290,.086,.085],["air",2900,1110,.11,.12]],chargedArrow:[["triangle",790,275,.16,.12],["air",3650,1580,.16,.18]],bolt:[["sine",820,390,.13,.09],["sine",1100,580,.1,.038]],cross:[["air",630,2420,.13,.19],["sine",240,475,.13,.075]],dash:[["air",3220,1140,.115,.17],["sine",920,270,.14,.095]],cover:[["air",1130,450,.09,.14]],break:[["air",1780,485,.2,.2],["triangle",190,83,.17,.1]],hit:[["triangle",158,64,.13,.145],["air",1150,515,.11,.15]],heavyHit:[["triangle",174,55,.2,.21],["air",1450,435,.15,.2]],block:[["triangle",470,197,.12,.12],["air",1370,465,.15,.21]],parry:[["sine",1090,1230,.19,.14],["sine",1570,1510,.15,.09]],evade:[["air",1480,2670,.085,.082]],vault:[["sine",400,620,.11,.054]],feint:[["air",1560,480,.085,.15]],pierce:[["air",940,2830,.14,.21],["triangle",520,235,.14,.092]],through:[["sine",730,280,.12,.07]],backstab:[["air",3300,560,.15,.19],["triangle",600,109,.115,.13]],reprisalWind:[["triangle",275,392,.13,.1],["air",890,1220,.11,.16]],reprisal:[["triangle",380,149,.125,.092]],drop:[["sine",540,102,.18,.115],["air",1280,440,.16,.16]],interrupt:[["triangle",405,111,.11,.1],["air",1830,402,.12,.17]],slam:[["triangle",112,49,.23,.24],["air",630,225,.19,.21]],ko:[["sine",167,42,.42,.19]]},vs,qo=new Set,Tg=[-1/0,-1/0];function Ag(n,e,t){if(!n)return;vs||(vs=jt.createDynamicsCompressor(),vs.threshold.value=-12,vs.knee.value=6,vs.ratio.value=12,vs.attack.value=.003,vs.release.value=.08,vs.connect(jt.destination));let i=jt.currentTime,s=t?18:12;for(let[r,o,a,l,c]of n){if(qo.size>=s)break;let h=jt.createGain(),d={gain:h,windSeat:e,end:i+l};if(r==="air"){let u=jt.createBufferSource(),f=jt.createBiquadFilter();f.type="bandpass",f.Q.value=.72,f.frequency.setValueAtTime(o,i),f.frequency.exponentialRampToValueAtTime(a,i+l),u.buffer=Tl,u.connect(f).connect(h),Object.assign(d,{source:u,filter:f})}else{let u=jt.createOscillator();u.type=r,u.frequency.setValueAtTime(o,i),u.frequency.exponentialRampToValueAtTime(a,i+l),u.connect(h),d.source=u}h.connect(vs),h.gain.setValueAtTime(1e-4,i),h.gain.linearRampToValueAtTime(c,i+(e===void 0?.007:.023)),h.gain.exponentialRampToValueAtTime(1e-4,i+l),d.source.onended=()=>{d.source.disconnect(),d.filter?.disconnect(),h.disconnect(),qo.delete(d)},qo.add(d),d.source.start(i),d.source.stop(d.end)}}function su(n){let e=jt.currentTime;for(let t of qo){if(t.windSeat!==n)continue;t.windSeat=void 0;let i=Math.min(t.end,e+.012);if(i<=e)continue;let s=t.gain.gain;s.cancelAndHoldAtTime?s.cancelAndHoldAtTime(e):s.cancelScheduledValues(e),s.linearRampToValueAtTime(0,i),t.source.stop(i)}}function Eg(n){if(!tr||jt?.state!=="running"||!wg[n.kind])return;if(n.type==="throw"||n.type==="slash"||n.type==="cast"){su(n.seat);let t=n.reprisal?er.reprisalWind:wg[n.kind][n.action];Ag(t,n.seat,n.type!=="throw");return}(n.type==="swing"||n.type==="loose"||n.type==="cross"||n.type==="feint")&&su(n.seat),(n.type==="drop"||n.type==="interrupt"||n.type==="parry")&&su(1-n.seat),n.type==="parry"&&su(n.seat);let e=er[n.type];if(n.type==="swing"&&(e=uS[n.kind]?.[n.action]),n.type==="loose"&&(e=n.kind==="arcanist"?er.bolt:n.heavy?er.chargedArrow:er.arrow),n.type==="hit")if(n.amount===void 0){if(jt.currentTime-Tg[n.seat]<.045)return;Tg[n.seat]=jt.currentTime,e=er.cover}else n.amount>=18&&(e=er.heavyHit);Ag(e,void 0,n.type!=="swing"&&e!==er.cover)}var ne=n=>document.getElementById(n),Gr=n=>[...document.querySelectorAll(n)],Bn=new URLSearchParams(location.search),or=Bn.get("spar"),mi=o0(Bn.get("pack"),or),Ne=mi===as.guild,au=Ne?Qn.map(n=>pr.find(([e])=>n===e)):pr,yd=n=>au.map(e=>n[pr.indexOf(e)]),Ts=mi===as.classic,{ids:ar,colors:fS,route:Al}=mi,Qt=ar.slice(0,2);Ne&&!or&&ar.includes(Bn.get("hero"))&&(Qt[0]=Bn.get("hero"));var dS=Ne&&!or&&Bn.get("lesson")==="breaker";dS&&Qt.splice(0,2,"breaker","duelist");function vd(n){let e=ar.indexOf(n);return'--atlas:url("./'+(e<3?mi.atlas:mi.extraAtlas)+'");--pos:'+e%3*50+"%;--color:"+fS[e]}document.body.dataset.pack=Ne?"guild":Ts?"classic":"echo";document.body.style.setProperty("--atlas",'url("./'+mi.atlas+'")');document.title=Ne?"\u8FC7\u4E24\u62DB Wanna Duel?":mi.title+" \xB7 Arena";ne("siteHome").hidden=location.protocol==="file:";ne("title").textContent=ne("edition").textContent=mi.title;ne("badge").textContent=mi.badge;ne("subtitle").textContent=mi.subtitle;ne("brand").textContent=Ne?"\u804C\u4E1A\u5BF9\u51B3":Ts?"\u5FCD\u8005\u5BF9\u51B3":"\u672F\u5F0F\u5BF9\u51B3";ne("seal").textContent=Ne?"\u62DB":mi.title[1];ne("previous").textContent=mi===as.echo?"\u8FC7\u4E24\u62DB":"\u8680\u754C";ne("previous").href=mi===as.echo?location.pathname+"?pack=guild":location.pathname+"?pack=echo";ne("switch").href=Ts?location.pathname+"?pack=guild":location.pathname+"?pack=classic";ne("switch").textContent=Ts?"\u8FC7\u4E24\u62DB \u2197":"\u98CE\u5207";ne("artsGuide").hidden=Ts||Ne;ne("guildGuide").hidden=!Ne;ne("oldGuide").hidden=Ne;ne("legacyAim").hidden=Ne;Ne||(ne("aimHelp").textContent="\u540C\u5C4F\u53CC\u4EBA\u548C\u89E6\u63A7\u81EA\u52A8\u671D\u5411\u5BF9\u624B\u3002");Ne&&(ne("supply").textContent="\u6062\u590D 10 \u70B9\u751F\u547D\u3002",ne("dummy").textContent="\u6728\u6869\u91CD\u62DB");ne("classicGuide").hidden=!Ts;Ts?ne("map").options[3].remove():ne("map").selectedIndex=3;var na={jump:["breaker","arcanist","\u8DF3\u5288\u907F\u843D\u661F","T \u5F00\u542F\u843D\u661F \xB7 \u6307\u5411\u4FA7\u9762\uFF0C\u91D1\u5708\u8FC7\u534A\u6309 K"],flash:["duelist","arcanist","\u95EA\u73B0\u907F\u843D\u661F","T \u5F00\u542F\u843D\u661F\uFF0C\u91D1\u5708\u5408\u62E2\u524D\u6309\u7A7A\u683C"],parry:["duelist","duelist","\u67B6\u53CD\u63A5\u7A81\u523A","T \u5F00\u542F\u7A81\u523A\uFF0C\u770B\u89C1\u76F4\u7EBF\u6309 K"],pierce:["ranger","duelist","\u7A7F\u6797\u7BAD\u7834\u63A9\u4F53","\u7784\u51C6\u6728\u6869\u6309 Q \u7A7F\u900F\u63A9\u4F53\uFF0C\u518D\u7528 J \u5BF9\u6BD4"],flank:["shade","warden","\u7A7F\u5F71\u7834\u76FE","T \u4E3E\u76FE \xB7 \u6307\u5411\u76FE\u540E\u6309 K \xB7 \u56DE\u8EAB\u7784\u51C6\u6309 Q"],block:["warden","ranger","\u683C\u6321\u53CD\u51B2","T \u653E\u7BAD \xB7 \u9762\u5411\u5C04\u624B\u6309 K \xB7 \u6321\u4F4F\u63A5 Q"],wall:["warden","shade","\u649E\u5899\u8FFD\u51FB","\u7784\u51C6\u6728\u6869\u6309 Q \u649E\u5899\uFF0C\u89C2\u5BDF\u8FFD\u52A0\u4F24\u5BB3"]},pS={jump:"vault",flash:"evade",parry:"parry",pierce:"through",flank:"backstab",block:"reprisal",wall:"slam"},Md=0,mS={duelist:"\u5148\u9A97\u51FA\u67B6\u53CD\uFF0C\u518D\u8FDB\u653B\u3002\u5730\u9762\u6280\u548C\u65A5\u73AF\u53EF\u4EE5\u76F4\u63A5\u7834\u62DB\u3002",breaker:"\u88C2\u5730\u9501\u4F4F\u671D\u5411\u3002\u7ED5\u5230\u8EAB\u540E\uFF0C\u7559\u610F\u8DF3\u5288\u843D\u70B9\u3002",arcanist:"\u8D70\u51FA\u843D\u661F\u5708\uFF0C\u7B49\u65A5\u73AF\u4EA4\u6389\u518D\u8FD1\u8EAB\u3002",ranger:"\u7EFF\u7EBF\u4EAE\u8D77\u5C31\u6A2A\u79FB\u3002\u4E00\u5C42\u63A9\u4F53\u6321\u4E0D\u4F4F\u7A7F\u6797\u7BAD\u3002",shade:"\u7EA2\u5708\u662F\u7A7F\u5F71\u843D\u70B9\u3002\u8F6C\u8EAB\u76EF\u4F4F\u523A\u5BA2\uFF0C\u522B\u5BF9\u7740\u539F\u5730\u6325\u7A7A\u3002",warden:"\u84DD\u6247\u9762\u53EA\u80FD\u62A4\u6B63\u9762\u3002\u7ED5\u5230\u76FE\u540E\u6216\u7528\u5730\u9762\u6280\u3002"},Wt=ne("lesson");if(Ne)for(let[n,e]of Object.entries(na))Wt.add(new Option(e[2],n));var gd=Bn.get("drill"),Lg=Ne&&!or&&Object.hasOwn(na,gd);Lg&&(Wt.value=gd,Qt.splice(0,2,...na[gd].slice(0,2)));Wt.onchange=()=>{Wt.value&&(Qt.splice(0,2,...na[Wt.value].slice(0,2)),ne("map").selectedIndex=3,bn=0),ns()};var lu=()=>Wt.value==="flank"?"slash":"spell",Dg=Ne&&!or&&["short","classic","rogue"].includes(Bn.get("run")),Ie=Lg?"training":Dg?"trial":"solo",bn=0,Ee,Rt="home",Jn,xn,Ug=Gr("[data-mode]"),It=1,hu=[0,0],Ng=2,wi=[],uu,xd=0,Zo=0,Ms=0,ir=0,El=0,Fg,$o=1,bs=!1,sr=1,_n=!1,jn=!1,Yo=!1,Si=matchMedia("(pointer:coarse)").matches,Cl=matchMedia("(prefers-reduced-motion: reduce)").matches,Zt=n=>{ne("callout").textContent=n,El=1.3},Ct=bg(()=>Rt==="fight"||Rt==="ready",()=>Ie,{target:(...n)=>Jn.target(...n)},Zt,Ne,()=>Rt==="home",Si);for(let n of ne("inputMode").querySelectorAll("button"))n.onclick=()=>{if(Rt==="home"){if(Ct.changeMovement(n.dataset.control),Bn.has("control")){Bn.delete("control");let e=new URL(location.href);e.searchParams.delete("control"),history.replaceState(history.state,"",e)}ns()}};function bd(n){return Ie==="local"?yd(bi[1+n]).map(Xo):Ct.labels()}function kg(n){if(Ct.keyboard()){if(Wt.value==="flank")return"T \u4E3E\u76FE \xB7 \u677E\u5F00\u65B9\u5411\u6309 K\uFF0C\u518D\u6309 A + L \u56DE\u8EAB\u80CC\u523A";if(Wt.value==="jump")return"T \u5F00\u542F\u843D\u661F \xB7 \u91D1\u5708\u8FC7\u534A\u6309 K \u8FD1\u8DF3"}if(Si)return n.replace(/按 T|T 开启|T 键切换|T 让/g,"\u70B9\u6728\u6869").replaceAll(" K"," \u804C\u4E1A\u6280").replaceAll(" Q"," \u91CD\u62DB").replaceAll(" J"," \u666E\u653B").replaceAll("\u7A7A\u683C","\u95EA\u73B0");let[e,t,i]=Ct.labels();return n.replace(/ [KQJ]/g,s=>" "+{K:t,Q:i,J:e}[s[1]])}function Og(){return Ct.clickMove()?"\u53F3\u952E\u79FB\u52A8 \xB7 S \u505C\u6B65 \xB7 \u5DE6\u952E\u666E\u653B \xB7 Q \u804C\u4E1A\u6280 \xB7 E \u91CD\u62DB \xB7 \u7A7A\u683C\u95EA\u73B0":"WASD \u516B\u5411 \xB7 J \u666E\u653B \xB7 K \u804C\u4E1A\u6280 \xB7 L \u91CD\u62DB \xB7 \u7A7A\u683C\u95EA\u73B0"}var Bg=Gr(".cutin");function gS(n){let e=Bg[n.seat];e.style=vd(n.kind),e.querySelector("b").textContent=en[n.kind].ult,e.getAnimations().forEach(t=>t.cancel()),e.animate([{opacity:0,transform:Cl?"none":"translateY(-25%)"},{opacity:1,transform:"none",offset:.13},{opacity:1,offset:.68},{opacity:0,transform:Cl?"none":"translateY(-10%)"}],{duration:840,easing:"ease-out"})}var Cn=()=>Qt.map(n=>en[n].name),xS=Ne?I0():null,ws=!1,un=null,Ss=null,rr=.5,Fi=ne("preview"),ou=null,Ko=0;ne("skillBook").hidden=!Ne;function Sd(n="spell"){let e=Rt==="home"?bn:0;xS.open(Qt[e],n,bd(e))}ne("skillBook").onclick=()=>Sd();ne("description").onclick=n=>{let e=n.target.closest("[data-skill]");e&&Sd(e.dataset.skill)};var _S=["rush","kite","counter"];ne("rogueMode").hidden=!Ne;var Rl=Dg&&Bn.get("run")==="rogue",md=Bn.get("seed"),Cg=Rl&&/^\d{1,10}$/.test(md)&&Number(md)<=4294967295?Number(md):null,nr=()=>Ne&&Ie==="trial",Br=()=>nr()&&Rl,wd=n=>xr[Math.min(xr.length-1,qn.selectedIndex+(Br()?0:n-1))],je,es=()=>je?.stages[It-1],Rg=()=>es()?.map??It-1,Il=()=>Fl(je).map(n=>os[n].name).join(" \xB7 "),cu=[ne("blueBot"),ne("redBot")];for(let[n,e]of cu.entries()){e.add(new Option((n?"\u8D64 \xB7 ":"\u9752 \xB7 ")+"\u81EA\u52A8","auto"));for(let[t,i]of Object.entries(tu))e.add(new Option((n?"\u8D64 \xB7 ":"\u9752 \xB7 ")+i.name,t));e.onchange=ns}var zr,jo=ne("blueLevel"),qn=ne("level");if(Ne){qn.replaceChildren();for(let t of xr)jo.add(new Option("\u9752 \xB7 "+ii[t].name,t)),qn.add(new Option(ii[t].name,t));jo.value="1";let n=Bn.get("level"),e=Bn.get("tier");or?qn.value="1":(qn.value=xa,/^[1-6]$/.test(n)?qn.value=xr[Number(n)-1]:/^[012]$/.test(e)&&(qn.value=e))}var zg=()=>[Number(jo.value),Number(qn.value)],Qo=!1;for(let n of[jo,qn])n.onchange=()=>{Qo=!1,ns()};if(or){let[n,e,t,i,s,r]=or.split(",");if(Object.hasOwn(tu,n)&&Object.hasOwn(tu,e)&&ar.includes(t)&&ar.includes(i)&&/^[0-3]$/.test(s)&&Number(s)<ne("map").options.length&&/^\d{1,10}$/.test(r)&&Number(r)<=4294967295){Ie="watch",Qt[0]=t,Qt[1]=i,cu[0].value=n,cu[1].value=e,ne("map").selectedIndex=Number(s),ne("format").selectedIndex=0,zr=Number(r);let o=Bn.get("tiers");Ne&&/^[0-5],[0-5]$/.test(o)?[jo.value,qn.value]=o.split(","):Ne&&(Qo=!0)}}var Jo=n=>Ie==="watch"?n?"\u8D64\u5E2D":"\u9752\u5E2D":n?Ie==="training"?"\u6728\u6869":Ie==="local"?"P2":es()?.boss?"\u9996\u9886":"\u7535\u8111":"P1",Vg=()=>hu.join(" \u2236 "),Gg=Gr(".keys"),_d=Gr(".fighter"),yn=ne("panel"),Hg=[["\u5355\u4EBA","WASD"],["\u53CC\u4EBA \xB7 \u9752","WASD"],["\u53CC\u4EBA \xB7 \u8D64","\u65B9\u5411\u952E"]];ne("bindings").innerHTML='<div class="line"><b>\u79FB\u52A8</b><b>\u8FDC / \u8FD1 / \u53CD</b><b>\u95EA\u6B65</b><b>\u672F / \u5965\u4E49 / \u7279\u6280</b></div>'+Hg.map(([n,e],t)=>'<div class="line"><small>'+n+" "+e+"</small><b>"+bi[t].slice(0,3).join(" ")+"</b><b>"+Xo(bi[t][3])+"</b><b>"+bi[t].slice(4).join(" ")+"</b></div>").join("")+"<p>\u5355\u4EBA\u8FD8\u53EF\u7528\u5DE6\u952E\u8FDC\u653B\u3001\u53F3\u952E\u8FD1\u6218\u3001\u5DE6 Shift \u5F39\u53CD\u3002</p>";Ne&&(ne("bindings").innerHTML='<div class="line"><b>\u79FB\u52A8</b><b>\u666E\u653B / \u804C\u4E1A\u6280</b><b>\u91CD\u62DB</b><b>\u95EA\u73B0</b></div>'+Hg.map(([n,e],t)=>{let[i,s,r,o]=t===0?iu.wasd:yd(bi[t]).map(Xo);return'<div class="line"><small>'+n+" "+e+"</small><b>"+i+" / "+s+"</b><b>"+r+"</b><b>"+o+"</b></div>"}).join("")+'<div class="line"><small>\u5355\u4EBA \u53F3\u952E\u79FB\u52A8</small><b>\u5DE6\u952E / Q</b><b>E</b><b>\u7A7A\u683C</b></div><p>WASD \u7EAF\u952E\u76D8\u6A21\u5F0F\u4E0B\uFF0C\u4E24\u952E\u7EC4\u5408\u8D70\u659C\u7EBF\u3002\u505C\u6B65\u4FDD\u7559\u671D\u5411\uFF0C\u6309\u4F4F J \u8FDE\u7EED\u666E\u653B\u3002\u8DF3\u5288\u3001\u7A7F\u5F71\u3001\u843D\u661F\u6309\u4F4F\u65B9\u5411\u653E\u8FDC\uFF0C\u677E\u5F00\u653E\u8FD1\u3002\u53F3\u952E\u70B9\u5730\u6A21\u5F0F\u7528\u9F20\u6807\u7784\u51C6\uFF0C\u53F3\u952E\u6539\u8DEF\uFF0CS \u505C\u6B65\uFF0C\u6309\u4F4F\u5DE6\u952E\u8FDE\u7EED\u666E\u653B\u3002</p>');for(let n of ar){let e=document.createElement("button");e.className="card",e.style=vd(n),e.innerHTML="<em></em><strong>"+en[n].name+"</strong><small>"+en[n].title+"</small>",e.onclick=()=>{Wt.value="",Qt[bn]=n,ns(),Or("tap")},ne("cards").append(e)}function ns(){Ug.forEach(r=>r.ariaPressed=String(r.dataset.mode===Ie&&(Ie!=="trial"||r.id==="rogueMode"==!!Rl))),ne("difficulty").hidden=!["solo","watch"].includes(Ie)&&!nr();let n=Ne&&Ie==="watch";jo.hidden=!n,ne("difficulty").querySelector("label").textContent=n?"\u53CC\u65B9\u5F3A\u5EA6":nr()&&!Rl?"\u8D77\u59CB\u5F3A\u5EA6":"\u7535\u8111\u5F3A\u5EA6";let e=ii[qn.value],t=Ne&&Ie==="solo"&&!!e.warning;if(Ne)for(let r of qn.options)r.textContent=(n?"\u8D64 \xB7 ":"")+ii[r.value].name+(!n&&Number(r.value)===xa?" \xB7 \u966A\u7EC3":"");n||(Qo=!1),ne("profiles").hidden=ne("difficulty").hidden,ne("blueBot").hidden=Ie!=="watch",ne("mentor").hidden=!Ne||Ie!=="solo",ne("inputMode").hidden=!Ne||Si||Ie==="watch"||Ie==="local";for(let r of ne("inputMode").querySelectorAll("button"))r.ariaPressed=String(r.dataset.control==="point"===Ct.clickMove());let i=Ie==="trial";ne("format").parentElement.hidden=i||Ie==="training",Wt.parentElement.hidden=!Ne||Ie!=="training",ne("map").parentElement.hidden=i||Ie==="training"&&!!Wt.value,Ne&&(ne("dummy").textContent=lu()==="slash"?"\u6728\u6869\u4E3E\u76FE":"\u6728\u6869\u91CD\u62DB"),ne("itinerary").hidden=!nr(),nr()&&(ne("itinerary").innerHTML=Br()?"<span>\u5916\u5EAD</span><i></i><span>\u5C94\u8DEF</span><i></i><span>\u6DF1\u5904</span><i></i><span>\u738B\u5EA7</span>":"<span>01\u3000\u5251\u58EB</span><span>02\u3000\u8FDC\u7A0B</span><span>03\u3000\u5B88\u5173</span>"),ne("p2").disabled=i,i&&(bn=0,Qt[1]=Al[0],Wt.value="");for(let r=0;r<2;r++){let o=ne("p"+(r+1));o.ariaPressed=String(bn===r),o.textContent=(bn===r?"\u25C6  ":"")+Jo(r)+"  /  "+Cn()[r],o.onclick=()=>{bn=r,ns()}}Gr(".card").forEach((r,o)=>{r.ariaPressed=String(ar[o]===Qt[bn]),r.querySelector("em").textContent=[0,1].filter(a=>Qt[a]===ar[o]).map(Jo).join(" \xB7 ")});let s=en[Qt[bn]];if(Ne){let r=bd(bn);ne("description").innerHTML="<b>"+Qn.map((o,a)=>'<button data-skill="'+o+'"><kbd>'+Xo(r[a])+"</kbd> "+s.skills[o].name+"</button>").join("")+'<button data-skill="spell" class="open-moves">\u770B\u8303\u56F4\u4E0E\u65F6\u673A \u2197</button></b><p>'+(Ct.keyboard()&&["breaker","shade","arcanist"].includes(Qt[bn])?"\u6309\u65B9\u5411\u653E\u8FDC\uFF0C\u677E\u5F00\u653E\u8FD1\u3002":"")+s.hint+'</p><span id="matchtip">\u5BF9\u9635 '+en[Qt[1-bn]].name+"\u3000"+(nr()?Br()?"\u51FB\u788E\u91D1\u7EB9\u67F1\uFF0C\u8D70\u8FD1\u62FE\u53D6\u5BC6\u94A5\u3002\u80DC\u540E\u53EF\u8FDB\u5BC6\u5BA4\uFF0C\u4E5F\u53EF\u76F4\u63A5\u9009\u95E8\u3002":"\u6BCF\u5173\u6EE1\u8840\uFF0C\u80DC\u540E\u9009\u4E00\u679A\u7B26\u5370\u3002\u5931\u8D25\u53EF\u91CD\u8BD5\u672C\u5173\u3002":t&&!bn?["\u5148\u8EB2\u5F00\u865A\u7EBF\u8303\u56F4\u3002\u5BF9\u624B\u6536\u62DB\u540E\u4F1A\u505C\u987F 1 \u79D2\u3002","\u9884\u8B66\u7F29\u77ED\uFF0C\u7559\u610F\u5BF9\u65B9\u6536\u62DB\u540E\u7684\u8D70\u4F4D\u3002","\u5BF9\u624B\u4F1A\u4FA7\u79FB\u548C\u4F7F\u7528\u804C\u4E1A\u6280\u3002\u770B\u5230\u9632\u5FA1\u518D\u6362\u62DB\u3002"][Number(qn.value)-xa]:mS[Qt[1-bn]])+"</span>"}else ne("description").innerHTML="<b>"+(Ie==="local"?bi[1+bn][4]:"Q")+"\u3000"+s.spell+"\u3000\u3000 "+(Ie==="local"?bi[1+bn][5]:"E")+"\u3000"+s.ult+(s.weapon?"\u3000\u3000 "+(Ie==="local"?bi[1+bn][6]:"F")+"\u3000"+s.weapon.recall:"")+"</b><p>"+(s.weapon?"<span>"+s.weapon.fire+" \xB7 "+s.melee+"\u3000"+s.tactic+"</span>":"")+s.hint+" "+s.finish+"</p>";if(ne("home").inert=!1,ne("start").disabled=!1,ne("start").textContent={trial:Br()?"\u8FDB\u5165\u5730\u5BAB":nr()?"\u5F00\u59CB\u4E09\u5173\u8BD5\u70BC":"\u6311\u6218\u4E09\u5EA7\u5EAD\u9662",training:"\u8FDB\u5165\u7EC3\u4E60",solo:"\u5F00\u59CB\u5BF9\u51B3",local:"\u53CC\u4EBA\u5F00\u6218",watch:"\u5F00\u59CB\u89C2\u6218"}[Ie]+"\u3000 \u2192",ne("hint").textContent=i?Ne?Br()?"\u56DB\u5BA4\u63A2\u9669\u3000\xB7\u3000\u4E00\u6B21\u590D\u751F\u3000\xB7\u3000\u4E8C\u5BA4\u6DEC\u70BC":"Level "+[1,2,3].map(r=>xr.indexOf(wd(r))+1).join(" \u2192 ")+"\u3000\xB7\u3000\u7B26\u5370\u4EC5\u672C\u8F6E\u6709\u6548":Al.map(r=>en[r].name).join(" \u2192 ")+"\u3000\xB7\u3000\u6BCF\u5173\u6EE1\u8840\uFF0C\u8D25\u5317\u91CD\u6765":Ie==="training"?"\u968F\u65F6\u6309 T \u5207\u6362\u6728\u6869\u6295\u63B7\u6A21\u5F0F":"\u70B9\u51FB\u5E2D\u4F4D\uFF0C\u518D\u9009\u4E0B\u65B9\u89D2\u8272\u3000\xB7\u3000\u6BCF\u5C40 60 \u79D2",Ie==="solo"&&(ne("hint").textContent="\u9009\u62E9\u804C\u4E1A\u548C\u7535\u8111\u5F3A\u5EA6"),Ie==="watch"&&(ne("hint").textContent=zr==null?"\u9009\u62E9\u53CC\u65B9\u804C\u4E1A\u548C\u7535\u8111\u5F3A\u5EA6\u3002":"\u590D\u73B0\u573A\u6B21 \xB7 \u79CD\u5B50 "+zr+" \xB7 \u9996\u5C40\u751F\u6548"),ne("hint").hidden=Ne&&Ie==="solo",Ne&&Ie==="training"&&(ne("hint").textContent=Qt[1]==="arcanist"?Qt[0]==="breaker"?"T \u5F00\u542F\u843D\u661F\u3000\xB7\u3000\u91D1\u5708\u6DA8\u5230\u4E00\u534A\u6309 K \u8DF3\u5288":"T \u5F00\u542F\u843D\u661F\u3000\xB7\u3000\u91D1\u5708\u95ED\u5408\u524D\u6309\u7A7A\u683C\u95EA\u73B0":Qt[1]==="duelist"&&Qt[0]==="duelist"?"T \u5F00\u542F\u7A81\u523A\u3000\xB7\u3000\u770B\u89C1\u76F4\u7EBF\u6309 K \u67B6\u53CD":"T \u8BA9\u5BF9\u624B\u5FAA\u73AF\u91CD\u62DB\u3000\xB7\u3000R \u91CD\u7F6E"),Ne&&Ie==="training"&&Wt.value&&(ne("hint").textContent=na[Wt.value][3]),n){let r=zg().map(o=>ii[o].name);ne("hint").textContent=Qo?"\u65E7\u89C2\u6218\u94FE\u63A5 \xB7 \u6539\u52A8\u6863\u4F4D\u53EF\u5207\u6362\u65B0 Bot":r.join(" \u5BF9 ")+(zr==null?"\u3000\xB7\u3000\u540C\u6863\u5171\u7528\u51B3\u7B56\u9884\u7B97":"\u3000\xB7\u3000\u79CD\u5B50 "+zr)}Ne&&Ie==="training"&&(ne("hint").textContent=kg(ne("hint").textContent)),document.body.dataset.keyboard=String(Ct.keyboard()),ne("helpText").textContent=Ie==="local"?"\u9752\u5E2D WASD\u3000/\u3000\u8D64\u5E2D \u65B9\u5411\u952E\u3000\xB7\u3000\u5404\u81EA\u6309\u65B9\u5411\u7784\u51C6":Si?"\u6A2A\u5C4F\u6E38\u73A9\u3000\xB7\u3000\u5DE6\u4FA7\u79FB\u52A8\uFF0C\u53F3\u4FA7\u51FA\u62DB":Ne?(Ct.keyboard()?"1\u20136 \u9009\u89D2 \xB7 Enter \u5F00\u6218\u3000 /\u3000 ":"")+Og():"WASD \u79FB\u52A8\u3000 \xB7\u3000 \u5DE6\u952E\u8FDC\u653B\u3000 \xB7\u3000 \u53F3\u952E\u8FD1\u6218\u3000 \xB7\u3000 \u7A7A\u683C\u95EA\u6B65"}Ug.forEach(n=>n.onclick=()=>{Rl=n.id==="rogueMode",Ie=n.dataset.mode,It=1,ns(),Or("tap")});function Wg(){let n=Ie==="local";if(ne("drill").hidden=Ie!=="training",ne("trainingBar").hidden=!(ws||un),ne("assistName").textContent=un?"\u53D7\u51FB\u91CD\u7EC3":"\u5927\u5251\u58EB\u5E26\u7EC3",ne("assistPace").textContent=rr+"\xD7",ne("exitRetry").hidden=!un,ne("equipped").hidden=!je?.vault&&!je?.earned.length,ne("equipped").textContent=je?.vault?[je.revive?"\u590D\u751F \xD71":"\u590D\u751F \xD70",Il(),rs[je.boon]?.gift].filter(Boolean).join("\u3000/\u3000"):je?Il():"",ne("aimMode").hidden=!Ne||Ie==="local"||Ie==="watch"||Si,Kn(ne("aimMode"),Ct.aimMode()),ou=null,Ko=0,Fi.hidden=!Ne||Ie!=="training",!Fi.hidden){let e={jump:"slash",flash:"dash",parry:"slash",wall:"spell",pierce:"spell",flank:"slash",block:"slash"};Fi.replaceChildren(new Option("\u4E0D\u9884\u89C8",""),...Qn.map(t=>new Option("\u9884\u89C8 \xB7 "+ze(Ee.actors[0],t).name,t))),Fi.value=e[Wt.value]??"spell"}ne("pace").textContent=$o+"\xD7",ne("dummy").ariaPressed=String(bs),ne("stick").hidden=!Si||n||Ie==="watch";for(let e=0;e<2;e++){let t=Ee.actors[e],i=en[t.kind];if(_d[e].innerHTML='<i class="portrait" style="'+vd(t.kind)+'"></i><div><b>'+Jo(e)+(xn.levels&&(Ie==="watch"||["solo","trial"].includes(Ie)&&e)?" \xB7 "+ii[xn.levels[e]].name:"")+"\u3000"+i.name+'</b><output></output><div class="hp"><div class="fill"></div></div><div class="power"><div class="fill"></div></div></div>',Ne){let o=document.createElement("div");o.className="phase-meter",o.innerHTML="<i></i><strong></strong><span></span>",_d[e].lastElementChild.append(o)}let s=Gg[e];s.hidden=Si&&e===1&&!n&&Ie!=="watch",s.replaceChildren();let r=yd(bi[n?e+1:0]);for(let[o,[a,l]]of au.entries()){let c=document.createElement("button");c.className="key";let h={spell:i.spell,ult:i.ult,slash:i.melee,fire:i.weapon?.fire,recall:i.weapon?.recall};c.innerHTML="<b></b>"+(i.skills?.[a].name??h[a]??l),c.cap=i.skills?.[a]?.cooldown/50||({fire:i.weapon?.period,slash:i.weapon?.cycle,recall:i.weapon?.reload}[a]??(au[o][2]||i.cd)),c.dataset.label=Ie==="watch"||e&&!n?"\xB7":Si&&!n?"\u25C6":Ne?bd(e)[o]:Xo(r[o]),Ne&&(c.dataset.skill=a),Ne&&!e&&!n&&!Ct.keyboard()&&Ie!=="watch"&&(c.onpointerenter=d=>{d.pointerType==="mouse"&&(ou=a)},c.onpointerleave=()=>{ou=null}),Ct.keyboard()?(c.tabIndex=-1,c.style.pointerEvents="none"):Ie!=="watch"&&(!e||n)?Ct.connect(c,r[o]):c.style.pointerEvents="none",s.append(c)}}ne("round").textContent=Ie==="training"?"\u7EC3\u4E60":Ie==="trial"?je?.vault?es().name+"\u3000"+It+" / 4":"\u7B2C "+It+" / "+(je?.stages.length??Al.length)+" \u5173":Jr[Ee.variant]+"\u3000"+Vg()}function Kn(n,e){n.textContent!==String(e)&&(n.textContent=e)}function Td(){return _n?wi[Ee.tick-1]:Vr}function yS(n,e){let t=n.querySelector(".phase-meter"),i=Td()?.[e.seat],s=ii[xn.levels?.[e.seat]],r=L0(e);if(!r&&i?.prepare){let o=i.strikeTick-Ee.tick+1;r={label:"\u51C6\u5907 \xB7 "+ze(e,i.prepare).name,state:"wind",fraction:1-o/s.warning,time:(o*Jt).toFixed(2)+"s"}}if(!r&&i?.restUntil>=Ee.tick){let o=i.restUntil-Ee.tick+1;r={label:s.technique||i.x||i.z?"\u8C03\u6574":"\u505C\u987F",state:"chain",fraction:Math.min(1,o/s.pause),time:(o*Jt).toFixed(2)+"s"}}t.hidden=!r,r&&(t.dataset.phase=r.state,t.firstChild.style.transform="scaleX("+r.fraction+")",Kn(t.children[1],r.label),Kn(t.lastChild,r.time))}function vS(){let n=ne("readout");if(!Ne||_n||Rt!=="fight"||Ie==="local"||Ie==="watch"){n.hidden=!0;return}if(Ie==="training"){let a=bs&&!Ko?T0(Ee,Wt.value,Si,Ct.labels()):"";ne("coach").hidden=!a,a&&Kn(ne("coach"),a)}else ne("coach").hidden=!0;let e;if(Ee.vault?.mobs.some(a=>a.kind==="fuse"&&a.until&&Math.hypot(a.x-Ee.actors[0].x,a.z-Ee.actors[0].z)<qr+.3))ne("coach").hidden=!1,Kn(ne("coach"),"\u7206\u8424\u84C4\u529B \xB7 \u653B\u51FB\u6253\u65AD\u6216\u8D70\u51FA\u7EA2\u5708");else if(Ee.vault?.warning)ne("coach").hidden=!1,Kn(ne("coach"),"\u5F39\u5E55\u5C06\u81F3 \xB7 \u8EB2\u5F00\u91D1\u7EBF\u6216\u501F\u63A9\u4F53");else if((Ie==="solo"||je)&&xn.level===xa&&!ws&&!un){let a=Td()?.[1],l=a?.prepare?"\u907F\u5F00\u865A\u7EBF\u8303\u56F4":a?.restUntil>=Ee.tick&&!Ee.actors[1].action&&!Ee.shots.some(c=>c.seat===1)?Si?"\u5BF9\u624B\u505C\u987F \xB7 \u9760\u8FD1\u540E\u70B9\u666E\u653B":"\u5BF9\u624B\u505C\u987F \xB7 \u5BF9\u51C6\u540E\u6309\u4F4F "+Ct.labels()[0]:"";ne("coach").hidden=!l,l&&Kn(ne("coach"),l)}if(ws||un){let a=Si?["\u6A2A\u626B","\u8DF3\u5288","\u88C2\u5730","\u95EA\u73B0"]:Ct.labels();e=g0(Ee,Ct.aim(Ee,0),a,Ct.clickMove());let l=e?.text??(un?Ss.tip:"");ne("coach").hidden=!l,l&&Kn(ne("coach"),l)}let t=ou||e?.key||Ie==="training"&&Fi.value,i=Ee.actors[0];if(!t||i.action||i.dash||i.stun){n.hidden=!0;return}let s=ya(Ee,i,t,Ct.aim(Ee,0)),r=s.m,o=["guard","shield","flash"].includes(r.shape)?"\u5373\u65F6":(r.wind*Jt).toFixed(2)+"s "+(r.shape==="bolt"?"\u51FA\u624B":"\u751F\u6548");return n.hidden=!!e,Kn(n,r.name+"\u3000"+o+"\u3000\xB7\u3000"+s.note),s}function Pl(){if(_n&&(Kn(ne("frameTime"),(Ee.tick*Jt).toFixed(2)+"s"),ne("frameBack").disabled=Ee.tick===0,ne("frameNext").disabled=Ee.tick===wi.length),Ee.vault){let n=[je.revive?"\u590D\u751F \xD71":"\u590D\u751F \xD70",Il(),rs[je.boon]?.gift,Ee.vault.secret?.found?"\u5BC6\u94A5 \u2713":""].filter(Boolean).join("\u3000/\u3000");Kn(ne("equipped"),n)}Ie==="training"&&Kn(ne("record"),Ne?Wt.value?"\u62C6\u62DB\u6210\u529F "+Md+" \u6B21":"\u6210\u529F\u53CD\u5236 "+(Ee.actors[0].stats.counters??0)+" \u6B21":"\u6210\u529F\u5F39\u53CD "+Ee.actors[0].stats.parry+" \u6B21"),Kn(ne("timer").querySelector("strong"),Ie==="training"?"\u221E":Math.max(0,Math.ceil(Mu-Ee.tick*Jt)));for(let n=0;n<2;n++){let e=Ee.actors[n],t=_d[n];Ne&&yS(t,e),Kn(t.querySelector("output"),e.hp+" / "+e.maxHp);let i=e.hp*100/e.maxHp+"%";t.querySelector(".hp .fill").style.width=i,t.querySelector(".hp").style.setProperty("--hp",i),t.querySelector(".power .fill").style.width=(Ne?100*(1-e.cd.dash*50/ze(e,"dash").cooldown):e.energy)+"%",au.forEach(([s],r)=>{let o=Gg[n].children[r],a=s==="ult",l=s==="recall"&&bu(Ee,e);if(Ne){let u=!_n&&Ct.queued(n,s);o.classList.toggle("buffered",u),u?o.dataset.feedback=e.cd[s]>.18?"\u51B7\u5374\u4E2D":"\u5F85\u63A5":delete o.dataset.feedback,o.classList.toggle("casting",s===e.action?.key&&e.action.age<e.action.wind||s==="dash"&&e.dash>0),o.classList.toggle("previewing",!n&&Ie==="training"&&Fi.value===s)}let c=o.cap,h=e.cd[s],d=a&&e.energy<100?Math.floor(e.energy)+"%":h>0?(Math.ceil(h*10)/10).toFixed(1):s==="recall"&&e.kind==="forge"&&!l?(e.heat??0)+"/2":o.dataset.label;o.firstChild.textContent!==d&&(o.firstChild.textContent=d),o.style.setProperty("--wait",(a?100-e.energy:h/c*100)+"%"),o.classList.toggle("dim",h>0||s==="recall"&&!l),o.classList.toggle("lit",Ne&&ti(e)===s||a&&e.energy>=100||s==="recall"&&l>0&&!h)})}}function ea(n){ne("announce").hidden=!n,ne("announce").textContent=n}function ts(n){Ct.clear();for(let e of Bg)e.getAnimations().forEach(t=>t.cancel());Rt=n,Zo=0,Ms=0,ea(""),ne("callout").textContent="",ne("coach").hidden=ne("readout").hidden=!0,El=0,Ko=0}function ia(){je=null,It=1,un=null,ws=!1,yn.close(),ts("home"),ne("hud").hidden=!0,ne("home").hidden=!1,ne("error").hidden=!0,_n=!1,ns()}function MS(n){console.error(n),ia(),ne("error").hidden=!1,ne("error").textContent="\u65E0\u6CD5\u8F7D\u5165\u6218\u573A\u3002\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u7684 WebGL 2 \u652F\u6301\uFF0C\u5237\u65B0\u540E\u91CD\u8BD5\u3002"}async function pi(n=!0){if(un=null,Ss=null,Rt!=="opening"){ne("home").inert=!0,yn.close(),ts("opening"),ne("replayBar").hidden=!0,ne("start").disabled=!0,ne("start").textContent="\u51C6\u5907\u6218\u573A\u2026",n&&(It=1,hu=[0,0],Ng=ws?1:ne("format").selectedIndex+1,bs=!1,Md=0);try{let e=Ie==="trial";if(n&&(je=null,nr())){let i=crypto.getRandomValues(new Uint32Array(1))[0];je=Br()?jd(Cg??i):$d(i),Br()&&(Cg=null)}e&&(Qt[1]=es()?.foe??Al[It-1]),xn=await y0({mode:Ie,seed:Ie==="watch"?zr:void 0,levels:Ne&&Ie==="watch"&&!Qo?zg():void 0,kinds:Qt,variant:e?Rg():Ie==="training"&&Wt.value?3:ne("map").selectedIndex,level:e?je?wd(It):Math.min(2,It-1):Ne?Number(qn.value):qn.selectedIndex}),Ne&&Ie!=="watch"&&(xn.levels=[xn.level,xn.level]),Vr.fill(null),Ie==="watch"&&(zr=void 0,Qo=!1);let t=e?["balanced",es()?.style??_S[It-1]]:["rush","balanced"];if(xn.styles=cu.map((i,s)=>i.value==="auto"?t[s]:i.value),Ee=xn.state,je?.vault?n0(Ee,je):je&&Nl(Ee.actors[0],je),!Ts&&Ie==="training"){let i=Ne?1.25:Qt[0]==="forge"?2.15:4.4;Ee.actors.forEach((s,r)=>{s.x=r?i:-i,s.z=Ee.variant===1||Ee.variant===3?2:0}),(Wt.value==="pierce"||Wt.value==="block")&&Ee.actors.forEach((s,r)=>{s.x=(r?1:-1)*(Wt.value==="pierce"?3.6:2.55),s.z=Wt.value==="pierce"?0:2}),Wt.value==="wall"&&Ee.actors.forEach((s,r)=>{s.x=r?11.3:7.6,s.z=0}),Ee.actors[0].energy=100}Jn||(Jn=_g(ne("world"),ne("overlay"))),ne("home").hidden=!0,ne("hud").hidden=!1,ne("commands").hidden=!1,ne("replayBar").hidden=!0,Jn.setQuality(Fg),Jn.resize(),Jn.setup(Ee),Wg(),Pl(),Jn.draw(Ee,0,null),uu=structuredClone(Ee),wi=[],xd=performance.now(),_n=!1,ts("ready"),ir=1.45,ea(ws?"\u534A\u901F\u5E26\u7EC3":Ie==="training"?"\u8BD5\u3000\u62DB":e?je?.vault?"\u7B2C "+It+" \u5BA4 \xB7 "+es().name:"\u7B2C "+It+" \u5173 \xB7 "+Jr[Rg()]:"\u7B2C "+It+" \u5C40"),Or("start")}catch(e){MS(e)}}}ne("mentor").onclick=()=>{Qt.splice(0,2,"breaker","duelist"),bn=0,ns(),ws=!0,rr=.5,ru(tr),pi()};ne("assistPace").onclick=()=>{rr=rr===1?.5:1,ne("assistPace").textContent=rr+"\xD7"};ne("exitRetry").onclick=()=>qg();ne("start").onclick=()=>{ws=!1,rr=1,ru(tr),pi()};ne("guide").onclick=()=>ne("book").showModal();Gr(".close,.closeBook").forEach(n=>n.onclick=()=>ne("book").close());var Xg=N0(n=>{Fg=n,Jn?.setQuality(n)});ne("dev").onclick=()=>Xg.open();ne("sound").onclick=()=>{ru(!tr),ne("sound").textContent=tr?"\u97F3\u6548 \u5F00":"\u97F3\u6548 \u5173",Or("tap")};ne("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{ne("hint").textContent="\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F"}};function Hr(n,e,t,i){yn.classList.remove("run-result","vault-result","forge-result","secret-panel"),ne("tag").textContent=n,ne("heading").textContent=e,ne("summary").innerHTML=t,ne("actions").replaceChildren(...i.map(([s,r],o)=>{let a=document.createElement("button");return a.textContent=s,o||(a.className="primary"),a.onclick=r,a})),yn.showModal()}var Ig;function sa(){if(Rt==="pause"){yn.close(),ts(Ig);return}["ready","fight"].includes(Rt)&&(Ig=Rt,ts("pause"),Hr(Jr[Ee.variant]+"\u3000/\u3000\u7B2C "+It+" \u5C40","\u6682\u65F6\u505C\u624B",je?(je.vault?"<p>\u5730\u5BAB #"+je.seed+"\u3000\xB7\u3000"+(je.revive?"\u590D\u751F\u53EF\u7528":"\u590D\u751F\u5DF2\u7528")+"\u3000\xB7\u3000\u8FD4\u56DE\u9009\u89D2\u5C06\u7ED3\u675F\u672C\u8F6E</p>":"<p>\u91CD\u8BD5\u4FDD\u7559\u7B26\u5370\uFF0C\u8FD4\u56DE\u9009\u89D2\u7ED3\u675F\u672C\u8F6E\u3002</p>")+(je.boon?"<p>"+rs[je.boon].gift+"\u3000"+rs[je.boon].effect+"</p>":"")+Fl(je).map(n=>"<p>"+os[n].name+"\u3000"+os[n].effect+(je.earned.includes(os[n].link)?" \xB7 "+os[n].bonus:"")+"</p>").join(""):"<p>\u6062\u590D\u540E\u4ECE\u5F53\u524D\u5E27\u7EE7\u7EED\u3002\u66F4\u6362\u89D2\u8272\u4F1A\u91CD\u7F6E\u672C\u573A\u6BD4\u5206\u3002</p>",[["\u7EE7\u7EED\u5BF9\u51B3",sa],["Dev \u9762\u677F",()=>Xg.open(!0)],...Ne?[["\u62DB\u5F0F\u56FE\u9274",()=>Sd(Fi.hidden?"spell":Fi.value||"spell")]]:[],["\u64CD\u4F5C\u6307\u5357",()=>ne("book").showModal()],...je?.vault?[]:[un?["\u91CD\u8BD5\u7247\u6BB5",()=>Ad()]:je?["\u91CD\u8BD5\u672C\u5173",()=>pi(!1)]:["\u91CD\u65B0\u5F00\u59CB",()=>pi()]],["\u8FD4\u56DE\u9009\u89D2",ia]]))}ne("pause").onclick=sa;yn.addEventListener("keydown",n=>{if(!yn.classList.contains("vault-result")||!["ArrowLeft","ArrowRight"].includes(n.key))return;let e=yn.querySelectorAll(".door");e.length===2&&(n.preventDefault(),e[n.key==="ArrowRight"?1:0].focus())});yn.oncancel=n=>{n.preventDefault(),Rt==="pause"&&sa()};function Ad(){yn.close(),un=_0(uu,wi,Ss),Ee=un.state,un.damage=Ee.actors[1].stats.damage,Vr[1]=un.bot,rr=.5,_n=!1,jn=!1,ne("commands").hidden=!1,ne("replayBar").hidden=!0,Jn.resetEffects(),Wg(),Pl(),ts("ready"),ir=1.2,ea("\u8BD5\u4E00\u6B21")}function qg(){un=null,yn.close(),ra(wi.length),Cd()}function bS(){let n=Ee.result?.winner===1?"\u518D\u8BD5\u4E00\u6B21":"\u7247\u6BB5\u5B8C\u6210";ts("score"),Hr("\u53D7\u51FB\u91CD\u7EC3\u3000/\u3000\u4E0D\u8BA1\u5165\u6BD4\u5206",n,"<p>\u8FD9\u6B21\u627F\u53D7 "+(Ee.actors[1].stats.damage-un.damage)+" \u70B9\u4F24\u5BB3\u3002\u539F\u5C40\u6BD4\u5206\u4E0E\u56DE\u653E\u5DF2\u4FDD\u7559\u3002</p>",[["\u518D\u7EC3\u4E00\u6B21",Ad],["\u8FD4\u56DE\u539F\u5C40\u7ED3\u7B97",qg],["\u8FD4\u56DE\u9009\u89D2",ia]])}function SS(){let n=Object.entries(Zr);Hr("\u5730\u5BAB\u3000/\u3000\u7B2C\u4E8C\u5BA4\u5DF2\u6E05\u3000\xB7\u3000\u6DEC\u70BC","\u9009\u4E00\u79CD\u6218\u6280\u5F3A\u5316","<p>\u4FDD\u7559\u73B0\u6709\u9057\u7269\u3002\u5F3A\u5316\u6301\u7EED\u5230\u672C\u8F6E\u7ED3\u675F\u3002</p>",n.map(([e,t])=>[t.name,()=>{je=e0(je,e),yn.close(),Ed(0)}])),yn.classList.add("run-result","vault-result","forge-result");for(let[e,[t,i]]of n.entries()){let s=ne("actions").children[e],r=je.earned.includes(i.link);s.className="charm door",s.innerHTML="<small>"+(t==="twin"?"\u666E\u653B\u5F3A\u5316":"\u95EA\u73B0\u5F3A\u5316")+"</small><b>"+i.name+"</b><span>"+i.effect+"</span><em>"+(r?"\u5171\u9E23\u751F\u6548 \xB7 ":"\u53EF\u5171\u9E23 \xB7 ")+i.bonus+"</em>"}}function wS(n){let e=Ee.actors[0],t=i=>{i&&(je=Hd(je,Ee,i)),yn.close(),Ed(0)};yn.close(),Hr("\u5BC6\u5BA4\u3000/\u3000\u751F\u547D "+e.hp+" / "+e.maxHp,n.name,"<p>\u4EFB\u9009\u4E00\u79CD\u9988\u8D60\u3002\u79BB\u5F00\u540E\u4ECD\u53EF\u9009\u62E9\u6CC9\u95E8\u6216\u7130\u95E8\u3002</p>",[["\u4F11\u606F",()=>t("rest")],[n.gift,()=>t("gift")],["\u6682\u4E0D\u9886\u53D6",()=>t()]]),yn.classList.add("run-result","vault-result","secret-panel");for(let[i,s]of["\u989D\u5916\u6062\u590D 30 \u70B9\u751F\u547D\uFF0C\u8FDB\u5165\u4E0B\u5BA4\u65F6\u7ED3\u7B97",n.effect].entries()){let r=ne("actions").children[i];r.className="charm door",r.disabled=i===1&&e.hp<=n.cost;let o=document.createElement("span");o.textContent=r.disabled?"\u751F\u547D\u4E0D\u8DB3 \xB7 "+s:s,r.append(o)}}function Ed(n){let e=Ee.actors[0],t=n===0;if(t&&It===2&&!je.forged)return SS();let i=t?je.doors[It-1]:null,s=i&&Wd(je,Ee),r=je.reward?.floor===It-1?je.reward:null,o=n===null||!t&&je.revive,a=i?"\u9009\u4E00\u9053\u95E8\uFF0C\u63A5\u7740\u8D70":t?"\u5730\u5BAB\u5DF2\u7834":n===null?"\u5E73\u5C40":o?"\u4F59\u70EC\u672A\u7184":"\u6B62\u6B65\u4E8E\u6B64",l=i?"\u751F\u547D "+e.hp+" / "+e.maxHp+"\u3000\xB7\u3000\u51FB\u7834 "+Ee.vault.kills+" \u53EA\u3000\xB7\u3000"+(r?r.gift?rs[r.gift].gift:"\u4F11\u606F +30":s?"\u5BC6\u5BA4\u5DF2\u5F00\u542F":"\u9009\u62E9\u4E0B\u4E00\u5BA4"):t?"\u56DB\u5BA4\u901A\u5173\u3000\xB7\u3000\u5BC6\u5BA4 "+(je.discoveries??0)+"/3\u3000\xB7\u3000"+Il()+"\u3000#"+je.seed:n===null?"\u4FDD\u7559\u672C\u5BA4\u8D77\u59CB\u72B6\u6001\uFF0C\u4E0D\u6D88\u8017\u590D\u751F":o?"\u4EC5\u6B64\u4E00\u6B21\uFF0C\u4FDD\u7559\u9057\u7269\u5E76\u6EE1\u8840\u91CD\u8BD5\u672C\u5BA4":"\u91CD\u5F00\u5C06\u751F\u6210\u65B0\u7684\u8DEF\u7EBF\u548C\u9057\u7269",c=i?i.map((h,d)=>[h.hard?"\u7130\u95E8":"\u6CC9\u95E8",()=>{je=Qd(je,It-1,d,e.hp),It++,pi(!1)}]):o?[[n===null?"\u91CD\u8BD5\u672C\u5BA4":"\u6EE1\u8840\u590D\u751F",()=>{n!==null&&(je=t0(je)),pi(!1)}]]:[["\u518D\u63A2\u5730\u5BAB",()=>pi()]];if(Hr("\u5730\u5BAB\u3000/\u30000"+It+"\u3000"+es().name+"\u3000\xB7\u3000"+Cn()[1],a,"<p>"+l+"</p>",[...c,...s?[["\u63A2\u8BBF\u5BC6\u5BA4 \xB7 "+s.name,()=>wS(s)]]:[],["\u51B3\u80DC\u6162\u653E",()=>ta(!0)],["\u56DE\u770B\u672C\u5C40",()=>ta(!1)],["\u8FD4\u56DE\u9009\u89D2",ia]]),yn.classList.add("run-result","vault-result"),s&&(ne("actions").children[2].className="secret-entry"),i)for(let[h,d]of i.entries()){let u=ne("actions").children[h];u.className="charm door";let f=os[d.relic],g=d.boss?d.hard?"\u72C2\u66B4\u9996\u9886":"\u9996\u9886":d.mobs.map(p=>Ul[p]).join(" + ")+(d.hard?" \xB7 \u5F39\u5E55":""),x=je.forged&&Zr[je.forged].link===d.relic?"<strong>\u5171\u9E23 \xB7 "+Zr[je.forged].bonus+"</strong>":"";u.innerHTML="<small>"+(d.hard?"\u7130\u95E8":"\u6CC9\u95E8")+"\u3000\xB7\u3000\u6062\u590D "+d.heal+"</small><b>"+f.name+"</b><span>"+f.effect+"</span>"+x+"<em>"+en[d.foe].name+"\u3000/\u3000"+g+"\u3000\u2192</em>"}}function TS(n){let e=n===0,t=je.stages[It],i=e&&t,s=i?"\u9009\u4E00\u679A\u7B26\u5370\uFF0C\u5E26\u5165\u4E0B\u5173":e?"\u8BD5\u70BC\u901A\u5173":n===null?"\u5E73\u5C40":"\u60DC\u8D25 \xB7 \u518D\u8BD5\u672C\u5173",r=i?"\u4E0B\u5173\u3000"+Jr[t.map]+"\u3000/\u3000"+en[t.foe].name+" \xB7 Level "+(xr.indexOf(wd(It+1))+1):e?Cn()[0]+"\u3000\xB7\u3000"+Il():"\u6EE1\u8840\u91CD\u8BD5\uFF0C\u4FDD\u7559\u672C\u8F6E\u7B26\u5370",o=i?es().choices.map(a=>[os[a].name,()=>{je=Jd(je,It-1,a),It++,pi(!1)}]):[e?["\u518D\u95EF\u4E00\u8F6E",()=>pi()]:["\u91CD\u8BD5\u672C\u5173",()=>pi(!1)]];if(Hr("\u4E09\u5173\u8BD5\u70BC\u3000/\u3000"+It+" \xB7 "+en[es().foe].name+"\u3000/\u3000"+(e?"\u80DC":"\u672A\u901A\u8FC7"),s,"<p>"+r+"</p>",[...o,["\u51B3\u80DC\u6162\u653E",()=>ta(!0)],["\u56DE\u770B\u672C\u5C40",()=>ta(!1)],["\u8FD4\u56DE\u9009\u89D2",ia]]),yn.classList.add("run-result"),i)for(let[a,l]of es().choices.entries()){let c=ne("actions").children[a];c.className="charm";let h=document.createElement("span");h.textContent=os[l].effect,c.append(h)}}function Cd(){ts("score");let n=Ee.result.winner;if(je?.vault)return Ed(n);if(je)return TS(n);let e=Ie==="trial";Yo=e?n===1||n===0&&It===Al.length:n!==null&&hu[n]>=Ng;let t=n===null?"\u5E73\u5C40":e?n===1?"\u95EF\u5173\u5931\u8D25":Yo?"\u4E09\u5173\u5236\u9738":"\u901A\u8FC7\u7B2C "+It+" \u5173":Jo(n)+" "+Cn()[n]+(Yo?" \xB7 \u80DC\u51FA":" \xB7 \u62FF\u4E0B\u4E00\u5C40"),i=(s,r)=>'<div class="line"><span>'+r(Ee.actors[0])+"</span><b>"+s+"</b><span>"+r(Ee.actors[1])+"</span></div>";Hr(Cn()[0]+"\u3000"+Vg()+"\u3000"+Cn()[1]+"\u3000 /\u3000"+(Ee.result.reason==="ko"?"\u51FB\u5012":"\u65F6\u95F4\u5230"),t,i("\u5269\u4F59\u751F\u547D",s=>s.hp)+i("\u4F24\u5BB3",s=>s.stats.damage)+i(Ne?"\u53CD\u5236":"\u5F39\u53CD",s=>Ne?s.stats.counters??0:s.stats.parry)+i(Ne?"\u91CD\u62DB":"\u5FCD\u672F",s=>s.stats.cast)+(Ss?'<p class="lesson-result">\u6700\u540E\u53D7\u51FB \xB7 '+Ss.damage+" \u70B9\u3000"+Ss.tip+"</p>":"")+(Ie==="watch"?'<p class="seed">\u79CD\u5B50 '+Ee.seed+"\u3000\xB7\u3000"+Jo(0)+" \u5BF9 "+Jo(1)+(xn.levels?"\u3000"+xn.levels.map(s=>ii[s].name).join(" / "):"")+"</p>":""),[[Yo?"\u518D\u6765\u4E00\u573A":e?n===null?"\u91CD\u8BD5\u672C\u5173":"\u8FDB\u5165\u4E0B\u4E00\u5173":"\u4E0B\u4E00\u5C40",()=>{!Yo&&(!e||n!==null)&&It++,pi(Yo)}],...Ss?[["\u56DE\u5230\u53D7\u51FB\u524D\u91CD\u7EC3",Ad]]:[],["\u51B3\u80DC\u6162\u653E",()=>ta(!0)],["\u56DE\u770B\u672C\u5C40",()=>ta(!1)],["\u8FD4\u56DE\u9009\u89D2",ia]])}function ta(n){ne("trainingBar").hidden=!0,yn.close(),ts("replay"),_n=!0,ne("aimMode").hidden=!0,jn=!1,sr=1,ne("commands").hidden=!0,ne("stick").hidden=!0,ne("replayBar").hidden=!1;for(let e of["frameBack","frameNext","frameTime"])ne(e).hidden=!Ne;ne("seek").max=wi.length,n&&(sr=.5),ne("rate").textContent=sr+"\xD7",ne("play").textContent="\u6682\u505C",ra(n?Math.max(0,wi.length-180):0)}function ra(n){Ee=structuredClone(uu);for(let e=0;e<n;e++)ma(Ee,wi[e]);ne("callout").textContent="",El=0,Ne&&Zg(Ee.events),Jn.resetEffects(),Jn.draw(Ee,0,null),Pl(),Zo=0,ne("seek").value=n}function Rd(n){jn=!0,ne("play").textContent="\u7EE7\u7EED",ra(Math.max(0,Math.min(Ee.tick+n,wi.length)))}ne("frameBack").onclick=()=>Rd(-1);ne("frameNext").onclick=()=>Rd(1);ne("seek").oninput=n=>{jn=!0,ne("play").textContent="\u7EE7\u7EED",ra(+n.target.value)};ne("leave").onclick=()=>{_n=!1,ra(wi.length),Cd()};ne("play").onclick=()=>{Ee.result&&(ra(0),jn=!0),jn=!jn,ne("play").textContent=jn?"\u7EE7\u7EED":"\u6682\u505C"};ne("rate").onclick=()=>{sr=sr===2?.5:sr*2,ne("rate").textContent=sr+"\xD7"};window.addEventListener("keydown",n=>{if(Rt==="home"&&Ct.keyboard()&&!n.repeat&&!n.metaKey&&!n.altKey&&!n.ctrlKey&&!document.querySelector("dialog[open]")&&n.target?.tagName!=="SELECT"){let e=Number(n.code.match(/^Digit([1-6])$/)?.[1]);if(e){Gr(".card")[e-1].click(),ne("start").focus();return}if(n.code==="Enter"&&n.target===document.body){n.preventDefault(),ne("start").click();return}}if(!(n.repeat||ne("book").open||n.target===Fi&&n.code!=="Escape")){if(Ne&&Rt==="replay"&&["ArrowRight","ArrowLeft"].includes(n.code)){n.preventDefault(),Rd(n.code==="ArrowRight"?1:-1);return}n.code==="Escape"&&["ready","fight"].includes(Rt)&&(n.preventDefault(),sa()),n.code==="KeyR"&&Ie==="training"&&Rt==="fight"&&pi(),n.code==="KeyT"&&Rt==="fight"&&Ie==="training"&&Yg()}});addEventListener("blur",()=>{Ct.clear(),Rt==="fight"&&Ie!=="watch"&&sa()});document.addEventListener("visibilitychange",()=>{document.hidden&&sa()});function Yg(){bs=!bs,ne("dummy").ariaPressed=String(bs),Zt(bs?Ne?"\u6728\u6869 \xB7 "+ze(Ee.actors[1],lu()).name:"\u6728\u6869\u5F00\u59CB\u6295\u63B7":"\u6728\u6869\u505C\u6B62\u653B\u51FB")}ne("dummy").onclick=Yg;ne("pace").onclick=()=>{$o=$o===1?.5:$o===.5?.25:1,ne("pace").textContent=$o+"\xD7"};ne("reset").onclick=()=>pi();Fi.onchange=()=>Fi.blur();var Vr=[{},{}];function Zg(n){let e=n.find(s=>["parry","vault","block","evade","drop","interrupt","backstab","slam","pierce","through","feint"].includes(s.type));if(e){let s={parry:"\u67B6\u53CD\u6210\u529F",vault:"\u817E\u7A7A\u907F\u5F00",block:"\u6B63\u9762\u683C\u6321",evade:"\u95EA\u73B0\u907F\u5F00",drop:"\u51FB\u843D",interrupt:"\u84C4\u529B\u88AB\u6253\u65AD",backstab:"\u80CC\u523A\u547D\u4E2D",slam:"\u649E\u5899",pierce:"\u7A7F\u8FC7\u63A9\u4F53",through:"\u7A7F\u900F\u547D\u4E2D",feint:"\u64A4\u62DB\u8DC3\u5C04"}[e.type];Zt(Cn()[e.seat]+"\u3000"+s);return}let t=n.find(s=>s.type==="miss"),i=n.find(s=>s.type==="hit"&&s.amount);i?Zt(Cn()[i.seat]+"\u3000\u547D\u4E2D "+i.amount):t&&t.key==="slash"&&t.kind==="breaker"?Zt("\u8DF3\u5288 \xB7 \u843D\u5728\u7A7A\u5730"):t&&Zt(Cn()[t.seat]+"\u3000"+{cover:"\u63A9\u4F53\u963B\u6321",range:"\u76EE\u6807\u5728\u8303\u56F4\u5916",angle:"\u65B9\u5411\u504F\u79BB",flight:"\u98DE\u5F39\u843D\u7A7A"}[t.reason])}function AS(){if(_n&&Ee.result){jn=!0,ne("play").textContent="\u91CD\u64AD";return}let n=_n?wi[Ee.tick]:xn.controllers.map((i,s)=>{if(i==="human")return Ct.read(Ee,s);if(Ie==="training")return{angle:Math.atan2(Ee.actors[0].x-Ee.actors[1].x,Ee.actors[0].z-Ee.actors[1].z),fire:!Ne&&bs&&Ee.tick%55===0,[lu()]:Ne&&bs&&!Ee.actors[1].cd[lu()]};if(xn.levels)return Vr[s]=w0(Ee,s,xn.levels[s],xn.styles[s],Vr[s]);let r=dd(xn.level);return Ee.tick%r===0&&(Vr[s]=yg(Ee,s,xn.level,xn.styles[s])),Vr[s]});!_n&&!un&&Ie!=="training"&&wi.push(n),ma(Ee,n),Ct.end(Ee),!_n&&!un&&Ne&&Ie==="solo"&&(Ss=x0(Ee)??Ss);let e=Ee.events,t=Ie==="training"&&Ne?A0(Ee,e,Wt.value):"";if(Ie==="training"){if(Ne&&Ee.result)Ee=structuredClone(uu),Jn.resetEffects();else if(Ee.result){for(let i of Ee.actors)i.hp=i.maxHp,delete i.comboUntil,delete i.heat,delete i.featherUntil;Ee.result=null,Ee.tick=0}Ee.actors[0].energy=100}Ne&&(Ie==="training"||_n)&&Zg(e);for(let i of e){Jn.burst(i,!Cl);let s=en[i.kind]?.weapon;Ne?Eg(i):Or(i.type==="swing"?i.kind==="breaker"?"hammer":i.kind==="arcanist"?"lens":"cut":i.source==="blade"?"cut":i.type==="throw"&&s?s.shot:i.type),Ne&&i.type==="miss"&&!(i.key==="slash"&&i.kind==="breaker")&&i.seat===0&&["solo","trial"].includes(Ie)&&(i.key==="spell"||i.key==="slash"||i.reason==="cover")&&!e.some(r=>r.type==="evade")&&Zt({cover:"\u88AB\u63A9\u4F53\u6321\u4F4F",range:"\u8DDD\u79BB\u4E0D\u591F",angle:"\u65B9\u5411\u504F\u4E86"}[i.reason]??"\u843D\u7A7A"),i.type==="key"&&Zt("\u5BC6\u94A5\u5165\u624B \xB7 \u80DC\u540E\u53EF\u8FDB\u5BC6\u5BA4"),i.type==="unlock"&&Zt("\u91D1\u7EB9\u67F1\u5DF2\u788E \xB7 \u9760\u8FD1\u62FE\u53D6\u5BC6\u94A5"),i.type==="shatter"&&Zt("\u51FB\u7834 \xB7 \u56DE\u8840\u5E76\u5F15\u7206"),i.type==="fuse"&&Zt("\u7206\u8424\u5F15\u7206"),i.type==="moon"&&Zt("\u6708\u843D \xB7 \u95EA\u73B0\u9707\u51FB"),i.type==="purify"&&Zt("\u6E05\u6CC9 \xB7 \u6E05\u9664\u98DE\u5F39\uFF0C\u6062\u590D\u751F\u547D"),i.type==="awaken"&&Zt("\u5B88\u5173\u8005\u89C9\u9192 \xB7 \u5F39\u5E55\u52A0\u901F"),i.type==="echo"&&Zt(Cn()[i.seat]+"\u3000\u8FFD\u51FB \xB7 \u9707\u94F8"),i.type==="break"&&i.source==="nest"&&Zt(Cn()[i.seat]+"\u3000\u62C6\u9664\u7EB8\u5DE2"),i.type==="plume"&&Zt("\u7EB8\u9E64\u7834\u5370 \xB7 \u8FFD\u52A0\u4F24\u5BB3"),i.type==="recall"&&Zt(Cn()[i.seat]+"\u3000"+(en[i.kind].weapon?.recall??"\u56DE\u5203")),Ie==="training"&&i.seat===0&&i.type===pS[Wt.value]&&Md++,Ne&&["block","slam","backstab","pierce","feint","interrupt"].includes(i.type)&&Zt(Cn()[i.seat]+"\u3000"+{interrupt:"\u6253\u65AD \xB7 \u5730\u9762\u84C4\u529B",block:ti(Ee.actors[i.seat])?"\u683C\u6321\u6210\u529F \xB7 \u53EF\u76FE\u51B2":"\u683C\u6321\u6210\u529F",slam:"\u649E\u5899 \xB7 \u8FFD\u52A0 12",backstab:"\u80CC\u523A \xB7 \u8FFD\u52A0 21",pierce:"\u7A7F\u900F\u63A9\u4F53 \xB7 \u4F24\u5BB3\u8870\u51CF",feint:"\u64A4\u62DB \xB7 \u8DC3\u5C04"}[i.type]),Ne&&["drop","evade","vault","parry"].includes(i.type)&&Zt(Cn()[i.seat]+"\u3000"+{drop:"\u51FB\u843D \xB7 \u7A7A\u4E2D\u62DB\u5F0F\u4E2D\u65AD",evade:"\u95EA\u907F",vault:"\u817E\u7A7A\u907F\u5F00",parry:"\u67B6\u53CD\u6210\u529F"}[i.type]),!Ne&&i.type==="parry"&&Zt(Cn()[i.seat]+"\u3000\u5F39\u53CD \xB7 \u95EA\u6B65\u91CD\u7F6E"),!Ts&&i.type==="ultimate"&&gS(i),i.type==="ultimate"&&Zt(Cn()[i.seat]+"\u3000\u5965\u4E49 \xB7 "+en[i.kind].ult),i.type==="heal"&&i.amount&&Zt(Cn()[i.seat]+"\u3000\u6062\u590D "+i.amount),Cl||(i.type==="parry"&&(Ms=Math.max(Ms,.044)),i.type==="hit"&&i.amount&&(Ms=Math.max(Ms,i.source==="blade"?.036:i.amount>=18?.042:0)))}if(t&&(Zt(t),Ko=1.3),_n)ne("seek").value=Ee.tick,Ee.result&&(jn=!0,ne("play").textContent="\u91CD\u64AD");else if(un&&(Ee.result||Ee.tick>=un.until))bS();else if(Ee.result){let i=Ee.result.winner;i!==null&&hu[i]++,ts("outro"),ir=1.1,ea(Ee.result.reason==="ko"?"\u51B3\u3000\u80DC":"\u65F6\u3000\u5C3D")}}function Pg(){return _n?sr:un||ws?rr:Ie==="training"?$o:1}function $g(n){let e=Math.max(0,Math.min(.18,(n-xd)/1e3));if(xd=n,Rt==="ready")ir-=e,ir<=0?(Rt="fight",Zo=0,ea(""),Or("start"),Zt(Ie==="training"?Ne?kg(na[Wt.value]?.[3]??"T \u5207\u6362\u6728\u6869\u91CD\u62DB \xB7 R \u91CD\u5F00"):"T \u952E\u5207\u6362\u6728\u6869\u6295\u63B7 \xB7 \u5965\u4E49\u65E0\u9650":["solo","trial"].includes(Ie)?Ne?Si?"\u5DE6\u624B\u6447\u6746\u79FB\u52A8 \xB7 \u53F3\u624B\u70B9\u6309\u51FA\u62DB":Og():"\u5DE6\u952E\u8FDC\u653B \xB7 \u53F3\u952E\u8FD1\u6218 \xB7 Shift \u5F39\u53CD \xB7 \u7A7A\u683C\u95EA\u6B65":"")):ir<.55&&ea("\u5F00\u3000\u6218");else if(Rt==="fight"||Rt==="replay"&&!jn){let t=Math.max(0,e-Ms);if(Ms=Math.max(0,Ms-e),t>0)for(Zo+=t*Pg();Zo>=Jt&&(Rt==="fight"||Rt==="replay"&&!jn)&&Ms<=0;)Zo-=Jt,AS();Pl()}else Rt==="outro"&&(ir-=e,Pl(),ir<=0&&Cd());if(["fight","outro","ready","replay"].includes(Rt)){Ko=Math.max(0,Ko-e),El>0&&(!_n||!jn)&&(El-=e)<=0&&(ne("callout").textContent="");let t=!Cl&&(_n||Ie==="watch"||Rt==="outro");Jn.draw(Ee,Rt==="replay"&&jn?0:e*Pg(),Ct.target(),t,vS(),Ct.route(),Ct.keyboard()&&!_n&&Rt==="fight"?Ct.aim(Ee,0):null,Td())}requestAnimationFrame($g)}Ne&&Bn.has("control")&&Ct.changeMovement(Bn.get("control"),!1);ns();requestAnimationFrame($g);
