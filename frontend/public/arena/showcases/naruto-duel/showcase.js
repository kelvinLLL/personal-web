// Published source players are loaded on demand. The single-exchange demo runs locally.
const fighters = [
  {name:'千手扉间',form:'永夜逐光',note:'看刀锋划过的水线，以及突进落点。',cover:'https://i0.hdslb.com/bfs/archive/02d06753561fd96ea168b0edca2521a0cc0fe790.jpg',
   films:[
    {bv:'BV1JjyxzYET3',cid:43769791984,date:'2026.11.20',start:12,end:40,title:'登场影像 · 刀锋与潮涌'},
    {bv:'BV1UPsP6pETC',cid:43652680548,date:'2026.11.16',start:190,end:210,title:'技能实录 · 水刃挥击'}]},
  {name:'川木',form:'楔二',note:'看楔印展开后的近身压制与形态变化。',cover:'https://i0.hdslb.com/bfs/archive/daa5dae59d6614b174a53f0ab8f627ceb20638ef.jpg',
   films:[
    {bv:'BV1RwWm6SEMm',cid:43523047551,date:'2026.11.11',start:5,end:22,title:'登场情报 · 楔二状态'},
    {bv:'BV1KYx16BEG1',cid:43207165612,date:'2026.10.31',start:25,end:44,title:'技能实录 · 楔印进攻'}]}
];
const el=id=>document.getElementById(id);
const stamp=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
let opener=null;
function openFilm(person, film, trigger){
  opener=trigger;const frame=document.createElement('iframe');
  frame.title=person.name+' · '+film.title;frame.allow='autoplay; fullscreen; picture-in-picture';frame.allowFullscreen=true;
  const query=new URLSearchParams({bvid:film.bv,cid:film.cid,t:film.start,autoplay:1,danmaku:0});
  frame.src='https://player.bilibili.com/player.html?'+query;
  el('film-title').textContent=frame.title;el('embed').replaceChildren(frame);
  el('film-range').textContent=film.date+' · 精选 '+stamp(film.start)+'–'+stamp(film.end)+' · 播放器从片段起点播放，可续看原片';
  el('external').href='https://www.bilibili.com/video/'+film.bv+'/?t='+film.start;
  el('screen').hidden=false;el('film-title').focus({preventScroll:true});el('screen').scrollIntoView({block:'start'});
}
function closeFilm(){el('embed').replaceChildren();el('screen').hidden=true;opener?.focus();}
for(const f of fighters){
 const card=document.createElement('article');card.className='fighter';
 const cover=document.createElement('button');cover.className='cover';cover.type='button';cover.setAttribute('aria-label','播放'+f.name+'的登场影像');
 const img=new Image();img.src=f.cover; img.alt=f.name+'官方视频封面';img.referrerPolicy='no-referrer';img.loading='lazy';img.onerror=()=>{img.hidden=true};
 const icon=document.createElement('span');icon.className='play-dot';icon.textContent='▶ 登场影像';cover.append(img,icon);cover.onclick=()=>openFilm(f,f.films[0],cover);
 const body=document.createElement('div');body.className='fighter-body';const title=document.createElement('h3');title.textContent=f.name;
 const form=document.createElement('span');form.className='variant';form.textContent=f.form;title.append(form);const note=document.createElement('p');note.textContent=f.note;body.append(title,note);
 for(const film of f.films){const b=document.createElement('button');b.className='film-row';b.type='button';
 const name=document.createElement('strong');name.textContent=film.title;const meta=document.createElement('small');meta.textContent=film.date+' · '+stamp(film.start)+' ↗';b.append(name,meta);b.onclick=()=>openFilm(f,film,b);body.append(b);}
 card.append(cover,body);el('fighters').append(card);
}
el('close-film').onclick=closeFilm;document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!el('screen').hidden)closeFilm()});
const captions={
 hh:['双人同屏：两人分别选择进攻和防守指令，再同时结算。','玩家一 · 进攻','玩家二 · 防守'],
 ha:['你决定扉间何时松手；川木按选定的陪练策略接招。','你的指令','陪练策略'],
 aa:['选择两份预设策略，观察它们在同一条时间线上执行。','进攻脚本','防守脚本']
};
let mode='ha',running=false;
const modeButtons=[...el('modes').querySelectorAll('button')];
function selectMode(v){mode=v;for(const b of modeButtons)b.setAttribute('aria-pressed',String(b.dataset.mode===v));
 const [hint,at,de]=captions[v];el('mode-hint').textContent=hint;el('attack-label').textContent=at;el('defend-label').textContent=de;
 el('play').firstChild.textContent=v==='aa'?'运行脚本 ': '开始交锋 ';}
for(const b of modeButtons)b.onclick=()=>{if(!running)selectMode(b.dataset.mode)};
selectMode(mode);
function emit(action){window.dispatchEvent(new CustomEvent('arena:play',{detail:{action}}))}
el('play').onclick=()=>{
 if(running)return;running=true;[el('play'),el('attack'),el('defend'),...modeButtons].forEach(x=>x.disabled=true);
 const slow=el('attack').value==='charge',def=el('defend').value;
 const release=slow?1:.18,hit=release+.55,defAt=def==='early'?.13:hit-(def==='parry'?.12:.08);
 const age=hit-defAt;const result=def==='dash'?'闪步避开':age<.22?'护盾反弹':age<.76?'护盾格挡':'蓄力弹命中';
 const damage=slow?36:16;
 const detail=result==='护盾反弹'?'扉间受到 '+damage+' 点反弹伤害。':result==='蓄力弹命中'?'盾已结束，川木受到 '+damage+' 点伤害。':result==='护盾格挡'?'护盾仍在有效期，来弹消散。':'川木在命中时刻已离开原弹道。';
 const events=[{at:0,label:'扉间抬手',action:'ready'},{at:release,label:slow?'蓄满释放':'快速释放',action:'charge'},{at:defAt,label:def==='dash'?'川木闪步':'川木举盾',action:def==='dash'?'dash':'guard'},{at:hit,label:result,action:result==='护盾反弹'?'reflect':result==='蓄力弹命中'?'hit':'miss'}].sort((a,b)=>a.at-b.at);
 let i=0;const start=performance.now();const duration=hit+.45;
 el('result').textContent='正在结算双方指令…';el('progress').style.width='0%';
 function step(now){const t=(now-start)/1000;
  while(i<events.length&&events[i].at<=t){el('callout').textContent=events[i].label;emit(events[i].action);i++}
  el('progress').style.width=Math.min(100,100*t/duration)+'%';
  if(t<duration){requestAnimationFrame(step);return}
  el('result').textContent='释放 '+release.toFixed(2)+' 秒 · '+(def==='dash'?'闪步':'举盾')+' '+defAt.toFixed(2)+' 秒 · 接触 '+hit.toFixed(2)+' 秒。'+detail;
  running=false;[el('play'),el('attack'),el('defend'),...modeButtons].forEach(x=>x.disabled=false);
 }
 requestAnimationFrame(step);
};
