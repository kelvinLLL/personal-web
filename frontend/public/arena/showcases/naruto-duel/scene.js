// Original training markers and timing cues layered over the commissioned concept landscape.
(() => {
 const canvas=document.getElementById('duel-canvas'), ctx=canvas?.getContext('2d');if(!ctx)return;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let width=0,height=0,visible=false,frame=0,shot=null,guard=null,dash=null,impact=null;
 const blue='#8debf4',amber='#ffb476';
 function resize(){const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);
   width=r.width;height=r.height;canvas.width=Math.round(width*d);canvas.height=Math.round(height*d);ctx.setTransform(d,0,0,d,0,0);draw(performance.now());}
 function pulse(x,y,r,color){ctx.save();ctx.globalAlpha=.7;ctx.strokeStyle=color;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.stroke();ctx.restore()}
 function token(x,y,color,side){
  ctx.save();ctx.translate(x,y);ctx.scale(side,1);
  ctx.fillStyle='#081a21cc';ctx.beginPath();ctx.ellipse(0,3,22,5,0,0,Math.PI*2);ctx.fill();
  ctx.shadowColor=color;ctx.shadowBlur=12;ctx.strokeStyle=color;ctx.lineWidth=2;ctx.fillStyle='#132d34';
  ctx.beginPath();ctx.moveTo(0,-48);ctx.lineTo(8,-40);ctx.lineTo(1,-33);ctx.lineTo(-7,-41);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(-3,-30);ctx.lineTo(10,-23);ctx.lineTo(8,-12);ctx.lineTo(14,0);ctx.lineTo(4,-1);ctx.lineTo(-3,-12);ctx.lineTo(-12,0);ctx.lineTo(-18,-1);ctx.lineTo(-10,-19);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
 }
 function draw(now){
  ctx.clearRect(0,0,width,height);if(!width||!height)return;
  const a=width*.24,b=width*.76,y=height*.73;
  const dodge=dash===null?0:Math.max(0,1-(now-dash)/500);
  const bx=b+28*dodge,by=y-16*dodge;
  ctx.save();ctx.strokeStyle='#dbeee23b';ctx.setLineDash([3,8]);ctx.beginPath();ctx.moveTo(a,y-20);ctx.lineTo(b,y-20);ctx.stroke();ctx.restore();
  token(a,y,blue,1);token(bx,by,amber,-1);
  if(guard!==null && now-guard<760)pulse(bx,by-24,36,amber);
  if(dodge>0){ctx.save();ctx.strokeStyle=amber;ctx.globalAlpha=dodge;for(let j=0;j<3;j++){ctx.beginPath();ctx.moveTo(b-15,by-13-j*6);ctx.lineTo(bx-4,by-13-j*6);ctx.stroke()}ctx.restore()}
  if(shot && (now-shot.at)<550){
    const t=motion.matches ? 0.55 : Math.max(0,Math.min(1,(now-shot.at)/550)),from=shot.back?b:a,to=shot.back?a:b,x=from+(to-from)*t;
    ctx.save();ctx.strokeStyle=shot.back?amber:blue;ctx.lineWidth=4;ctx.shadowBlur=16;ctx.shadowColor=ctx.strokeStyle;
    ctx.beginPath();ctx.moveTo(x-(to-from)*.09,y-24);ctx.lineTo(x,y-24);ctx.stroke();ctx.fillStyle='#fffde6';ctx.beginPath();ctx.arc(x,y-24,7,0,Math.PI*2);ctx.fill();ctx.restore();
  }
  if(impact && now>=impact.at && now-impact.at<400)pulse(impact.back?a:b,y-24,10+(now-impact.at)/13,impact.back?blue:amber);
 }
 function tick(now){frame=0;draw(now);const active=[shot?.at,guard,dash,impact?.at].some(x=>x!=null&&now-x<800);
  if(visible&&!document.hidden&&active)frame=requestAnimationFrame(tick)}
 function schedule(){if(visible&&!document.hidden&&!frame)frame=requestAnimationFrame(tick);}
 window.addEventListener('arena:play',({detail})=>{const now=performance.now();switch(detail.action){
 case 'ready':shot=guard=dash=impact=null;break;
 case 'charge':shot={at:now,back:false};break;
 case 'guard':guard=now;break;
 case 'dash':dash=now;break;
 case 'reflect':shot={at:now,back:true};impact={at:now+550,back:true};break;
 case 'hit':shot=null;impact={at:now,back:false};break;
 case 'miss':shot=null;break;
 }schedule();});
 document.addEventListener('visibilitychange',schedule);
 new ResizeObserver(resize).observe(canvas);
 new IntersectionObserver(list=>{visible=list.some(e=>e.isIntersecting);schedule()}).observe(canvas);resize();
})();
