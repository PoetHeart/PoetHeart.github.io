import {explanations,trainingLab,exercises} from './reading.js?v=motion1';
import {experiment} from './steps.js';

const $=s=>document.querySelector(s);
const app=$('#app'), review=$('#review');
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const n2=n=>String(n).padStart(2,'0');
const storageKey='alec.learning.v1';
let catalog=[],index={},cache={},state={done:[],wrong:[]},canSave=true,stamp=0;
function unavailable(){canSave=false;$('#offline').hidden=false}
function load(){
  try{
    const data=JSON.parse(localStorage.getItem(storageKey));
    if(data) for(const k of ['done','wrong']) if(Array.isArray(data[k])) state[k]=[...new Set(data[k].filter(id=>Object.hasOwn(index,id)))];
    const probe=storageKey+'.probe';
    localStorage.setItem(probe,'1'); localStorage.removeItem(probe);
    if(localStorage.getItem('alec-still')==='yes')document.documentElement.dataset.still='';
  }catch{unavailable()}
}
function save(){
  if(canSave)try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{unavailable()}
  update();
}
function mark(id,ok){
  for(const k of ['done','wrong'])state[k]=state[k].filter(x=>x!==id);
  state[ok?'done':'wrong'].push(id);
  save();
}
const flat=b=>b.chapters.flatMap(c=>c.lessons);
const count=b=>flat(b).filter(d=>state.done.includes(d.id)).length;
const meter=b=>`<div class="meter" data-progress="${b.id}"><div></div><small></small></div>`;
function update(){
  for(const m of document.querySelectorAll('[data-progress]')){
    const b=catalog.find(b=>b.id===m.dataset.progress);
    const n=count(b),len=flat(b).length;
    m.querySelector('div').style.setProperty('--pct',100*n/len+'%');
    m.querySelector('small').textContent=n+' / '+len+' 已学';
  }
  for(const el of document.querySelectorAll('[data-badge]')){
    const k=el.dataset.badge, status=state.wrong.includes(k)?'待复习':state.done.includes(k)?'已学':'';
    el.textContent=status;el.classList.toggle('wrong',status==='待复习');
  }
  $('#records').textContent='学习记录'+(state.wrong.length?' · '+state.wrong.length:'');
}
function showRecords(){
  $('#history').innerHTML=catalog.map(b=>`<a class="line" href="#${b.id}">${b.id.toUpperCase()}${meter(b)}</a>`).join('')+
    `<h3>错题回顾 · ${state.wrong.length}</h3>`+(state.wrong.map(id=>`<a class="line" href="#${id}/quiz">${id.toUpperCase()}　${escape(index[id].title)} ↗</a>`).join('')||'<p>暂无错题</p>');
  $('#confirm').hidden=true;$('#clear').hidden=false;update();
  if(!review.open)review.showModal();
}
$('#records').onclick=showRecords;
$('#clear').onclick=()=>{$('#confirm').hidden=false;$('#clear').hidden=true;$('#cancel').focus()};
$('#cancel').onclick=showRecords;
$('#erase').onclick=()=>{
  state={done:[],wrong:[]};
  try{localStorage.removeItem(storageKey)}catch{unavailable()}
  review.close();delete app.dataset.current;render();
};
review.addEventListener('click',e=>{if(e.target.closest('a')){delete app.dataset.current;review.close()}});
const downloads=b=>`<div class="downloads"><a download href="books/${b.id}.pdf">PDF ↓</a><a download href="books/${b.id}.zip">Markdown ↓</a><a download href="books/${b.id}.json">JSON ↓</a>${b.id==='ml'?'<a href="labs.zip" download>Python 实验 ↓</a>':''}</div>`;
const crumbs=b=>`<div class="crumbs"><a href="#">学习中心</a><span> / </span><a href="#${b.id}">${b.id.toUpperCase()} 目录</a></div>`;
function list(d,current=''){
  return `<a href="#${d.id}" class="row ${d.id===current?'selected':''}" ${d.id===current?'aria-current="location"':''}><span class="num">${d.id.split('-')[1]}</span><span>${escape(d.title)}${d.id.startsWith('ml-')?'<i title="原理动画" aria-label="原理动画"> ▷</i>':d.demo?'<i title="分步实验" aria-label="有分步实验"> ▷</i>':''}</span><b data-badge="${d.id}"></b></a>`;
}
function toc(b,current=''){
  return b.chapters.map((c,i)=>`<section id="ch-${i+1}"><h3><a href="#${b.id}/ch-${i+1}">${n2(i+1)}　${escape(c.title)}</a></h3>${c.lessons.map(d=>list(d,current)).join('')}</section>`).join('');
}
const labLink='<a class="thin" download href="labs.zip">下载 Python 实验包 ↓</a>';
function shelf(){
  app.innerHTML=`<div class="wrap shelf">
  <div class="intro"><div><div class="chapter-rubric">Study notes</div><h1>学习中心</h1><p>选一本手记，从案例、分步实验和自测开始。</p></div>
  <div class="finder"><label for="search">检索知识点</label><input id="search" type="search" placeholder="输入课程编号、术语或关键词" autocomplete="off"><div id="hits" hidden></div></div></div>
  <div class="cards">${catalog.map(b=>`<article class="card ${b.id}">
    <a href="#${b.id}" class="card-main"><img src="${b.id}.svg" width="320" height="180" alt="">
    <div class="pad"><div class="kicker">${b.id.toUpperCase()}　/　${b.chapters.length} 章　${flat(b).length} 节 <span>↗</span></div>
    <h2>${b.title}</h2><p>${b.summary}</p>${meter(b)}</div></a>
    ${downloads(b)}</article>`).join('')}</div>
  <div class="trail"><div class="chapter-rubric">Case study</div><h2>一笔订单为什么迟到？</h2>
  <div class="path">${[['cdt513-11','核对履约承诺'],['cdt516-09','找出生产瓶颈'],['cdt519-20','检查因果证据'],['ml-38','验证延迟预测']].map(([id,label],i)=>`<a href="#${id}"><small>0${i+1} / ${id.split('-')[0].toUpperCase()}</small>${label} <span>→</span></a>`).join('')}</div></div>
  <div class="foot"><p>三门选修课按<a href="${catalog[0].source}">岭南大学公开简介</a>选题。手记、案例与练习均为个人编写，机器学习为自主进阶。<br>学习记录仅保存在此浏览器中，可在右上角查看或清空。</p>${labLink}</div></div>`;
  const input=$('#search'),results=$('#hits');
  input.oninput=()=>{
    const q=input.value.trim().toLowerCase();
    results.hidden=!q;
    if(!q)return;
    const found=Object.values(index).filter(d=>[d.id,d.title,d.en,d.group].join(' ').toLowerCase().includes(q));
    results.innerHTML=found.map(d=>`<a href="#${d.id}"><small>${d.id.toUpperCase()}</small>　${escape(d.title)}</a>`).join('')||'<p>没有匹配的知识点</p>';
  };
  input.onkeydown=e=>{if(e.key==='Escape')results.hidden=true; if(e.key==='Enter'&&!results.hidden)results.querySelector('a')?.click()};
  input.onfocus=input.oninput;
  $('.finder').onfocusout=e=>{if(!e.currentTarget.contains(e.relatedTarget))results.hidden=true};
}
function directory(b){
  app.innerHTML=`<div class="wrap directory">${crumbs(b)}
  <div class="book"><img src="${b.id}.svg" alt=""><div><div class="chapter-rubric">${b.id.toUpperCase()} · ${b.en}</div><h1>${b.title}</h1><p>${b.route}</p>
    <div class="actions"><a class="solid" href="#${(flat(b).find(d=>!state.done.includes(d.id))||flat(b)[0]).id}">${count(b)?'继续学习':'开始学习'} →</a>${downloads(b)}</div></div>
  </div>
  ${b.primerFile?`<a class="first-lesson" href="#ml-01/start"><div><div class="kicker">从零开始　/　导学</div><strong>用六批订单训练第一个模型</strong><p>从一个车间问题出发，亲手调一条直线。训练时隐藏后两批的用时，再对照预测。</p></div><span aria-hidden="true">→</span></a>`:''}
  <div class="columns"><div><h2>章节目录</h2>${meter(b)}<p class="meta">▷　${b.id==='ml'?'39 节原理动画 · 点进章节即可播放':'含分步实验'}</p><div class="toc">${toc(b)}</div></div>
  <aside class="scope"><h3>${b.label}</h3><p>${b.scope}</p><p>${b.boundary}</p><p>${b.dataNote}</p>
  ${b.source?`<a href="${b.source}">核对校方简介 ↗</a>`:labLink+'<p>内含九章 Jupyter Notebook、独立脚本和参考输出。点击节末的“查看解题过程”即可核对推理题。只有节末自测计入学习进度。</p>'}
  ${b.id==='ml'?'<h3>动画选读</h3>'+['06','07','21','27','38'].map(num=>`<a class="demo-link" href="#ml-${num}/motion">▷　${index['ml-'+num].title}</a>`).join(''):''}<h3>分步实验</h3>${flat(b).filter(d=>d.demo).map(d=>`<a class="demo-link" href="#${d.id}/demo">▷　${d.title}</a>`).join('')}</aside></div></div>`;
}
function quiz(d){
  const node=$('#quiz');
  node.innerHTML=`<div class="kicker">CHECK YOURSELF</div><h2>自测</h2><p>${escape(d.q)}</p>
    ${d.options.map((x,i)=>`<button class="option" data-choice="${i}"><span>${'ABC'[i]}</span>${escape(x)}</button>`).join('')}
    <div class="response" role="status"></div><button class="thin reveal">查看答案</button>`;
  const out=node.querySelector('.response');
  node.onclick=e=>{
    const btn=e.target.closest('button');
    if(!btn)return;
    if(btn.classList.contains('retry')){quiz(d);node.querySelector('button').focus({preventScroll:true});return}
    const picked=btn.dataset.choice;
    const correct=Number(picked)===d.answer;
    if(picked!==undefined)mark(d.id,correct);
    node.querySelectorAll('.option').forEach((choice,i)=>{
      choice.disabled=true;
      if(i===d.answer)choice.classList.add('correct');
      else if(i===Number(picked))choice.classList.add('incorrect');
    });
    node.querySelector('.reveal').hidden=true;
    out.innerHTML=`<strong>${picked===undefined?'答案':correct?'答对了，已标记学完':'再想一想，已加入错题'} · ${'ABC'[d.answer]}</strong><p>${escape(d.why)}</p><button class="thin retry">重新作答</button>`;
  };
}
function start(b,d){
  app.innerHTML=`<div class="wrap beginner"><article class="paper">${crumbs(b)}
  <div class="kicker">ML　/　从零开始　·　模拟案例</div>
  <h1>用六批订单训练第一个模型</h1>
  <p class="term">First model · Training, validation and testing</p>
  <div class="jump"><a href="#ml-01/fit">调节预测线</a><a href="#ml-01">第一节 →</a><a href="books/ml.pdf" download>PDF ↓</a></div>
  ${explanations(d,escape,true)}
  <div class="turn"><a href="#ml">返回目录</a><a class="solid" href="#ml-01">第一节 · Python 与样本矩阵 →</a></div></article></div>`;
  trainingLab($('#fit-lab'));
}
function read(b,d){
  const lessons=flat(b),i=lessons.findIndex(x=>x.id===d.id);
  const link=(x,label)=>x?`<a href="#${x.id}"><small>${label}</small>${x.title}</a>`:`<a href="#${b.id}">返回目录</a>`;
  const hasDemo=!!d.demo,ml=b.id==='ml';
  app.innerHTML=`<div class="reader wrap">
    <aside class="side">${crumbs(b)}<h2>${b.title}</h2>${meter(b)}${downloads(b)}<nav class="toc">${toc(b,d.id)}</nav></aside>
    <article class="paper">
    <div class="mobilecrumb">${crumbs(b)}</div>
    <div class="kicker">${d.id.toUpperCase()}　/　${d.group}　<b data-badge="${d.id}"></b></div>
    <h1>${escape(d.title)}</h1><p class="term">${escape(d.en)}</p>
    <div class="jump">${ml?`<a class="to-motion" href="#${d.id}/motion">▶ 原理动画</a>`:''}<a href="#${d.id}/case">算例</a>${hasDemo?`<a href="#${d.id}/demo">▷ 分步实验</a>`:''}<a href="#${d.id}/quiz">自测</a><a href="books/${b.id}.pdf" download>PDF ↓</a></div>
    ${d.deep?`<nav class="reading-map" aria-label="本节详解">${d.primer?'<a href="#ml-01/start"><span>导学</span>用六批订单训练第一个模型</a>':''}${d.deep.map((v,i)=>`<a href="#${d.id}/deep-${i+1}"><span>详解 0${i+1}</span>${escape(v.title)}</a>`).join('')}</nav>`:''}
    <p class="lead">${escape(d.idea)}</p><h2>原理与条件</h2><p>${escape(d.theory)}</p>
    ${ml?`<div class="motion-slot" id="${hasDemo?'animation':'demo'}"><section id="motion" aria-label="原理动画"><p class="m-wait">正在准备动画，正文及练习可继续阅读。</p></section></div>`:''}
    <section id="case"  class="case"><h2>案例推演</h2><small>${d.lab?'本地实测 · 自主研究':['ml-34','cdt519-19'].includes(d.id)?'论文数据 · 来源见阅读依据':'自主练习 · 模拟数据，引用资料另注'}</small><p>${escape(d.case)}</p>
    ${d.code?`<pre><code>${escape(d.code)}</code></pre>`:''}
    ${d.lab?labLink+'<p>解压后按 README.md 安装依赖，运行脚本并与 results.json 核对。</p>':''}</section>
    <div class="trap"><strong>易错点</strong><p>${escape(d.trap)}</p></div>
    ${hasDemo?'<section id="demo"></section>':''}
    ${hasDemo&&ml?`<a class="to-motion" href="#${d.id}/motion">↑ 切换到原理动画</a>`:''}
    ${explanations(d,escape)}
    ${ml?exercises(d,escape):''}
    <section id="quiz"></section>
    ${d.related.length?`<h2>关联学习</h2><div class="related">${d.related.map(x=>`<a class="line" href="#${x}"><small>${x.toUpperCase()}</small> ${escape(index[x].title)} ↗</a>`).join('')}</div>`:''}
    <h2>阅读依据</h2><ul class="refs">${d.refs.map(([name,url])=>`<li><a target="_blank" rel="noopener" href="${escape(url)}">${escape(name)} ↗</a></li>`).join('')}</ul>
    <div class="turn">${link(lessons[i-1],'← 上一节')}${link(lessons[i+1],'下一节 →')}</div>
    </article></div>`;
  quiz(d);
  if(ml)attachMotion($('#motion'),d);
  if(hasDemo)experiment($('#demo'),d.demo,escape);
  if(d.id==='cdt516-12')$('#demo').insertAdjacentHTML('beforeend','<a class="line" href="#ml-12">下一站 · ML-12 分类阈值与决策成本 →</a>');
  const side=$('.side');
  const nav=side.querySelector('.toc');
  nav.scrollTop=Math.max(0,nav.querySelector('.selected').offsetTop-nav.clientHeight*.52);
}
// Retry only static book reads. A dropped connection should not strand the reader.
const pending=new Map();
async function requestBook(name){
  for(let attempt=0;attempt<3;attempt++){
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),[5500,8500,15000][attempt]);
    try{
      const r=await fetch('books/'+name+'.json',{signal:controller.signal});
      if(!r.ok)throw new Error(r.status);
      return await r.json();
    }catch(e){
      if(attempt===2)throw e;
      await new Promise(resolve=>setTimeout(resolve,250*(attempt+1)));
    }finally{clearTimeout(timeout)}
  }
}
function json(name){
  if(!pending.has(name))pending.set(name,requestBook(name).finally(()=>pending.delete(name)));
  return pending.get(name);
}
let activePlayer;
async function attachMotion(node,d){
  const num=d.id.slice(3);
  try{
    const [{mount},{default:scene}]=await Promise.all([
      import('./motion/player.js'),import('./motion/'+num+'.js')
    ]);
    if(!node.isConnected)return;
    const top=node.getBoundingClientRect().bottom;
    activePlayer=mount(node,scene,d,escape);
    const offset=node.getBoundingClientRect().bottom-top;
    if(top<=70)scrollBy({top:offset,behavior:'instant'});
  }catch(e){
    if(node.isConnected)node.innerHTML='<p class="m-wait" role="status">动画未能载入，可继续阅读原文或完成节末练习。 <button onclick="location.reload()">重新载入</button></p>';
  }
}
async function render(){
  const mine=++stamp;
  if(review.open)review.close();
  const [id,anchor]=location.hash.slice(1).split('/');
  const b=catalog.find(x=>x.id===id.split('-')[0]);
  if(activePlayer && (id!==app.dataset.current || !anchor || ['fit','start'].includes(anchor))){
    activePlayer.destroy();activePlayer=null;
  }else activePlayer?.pause();
  const title='学习中心 · Alec 的手记';
  try{
    if(!id){shelf();document.title=title}
    else if(id===b?.id){directory(b);document.title=b.title+' · '+title}
    else if(b && Object.hasOwn(index,id)){
      if(!cache[b.id]){
        delete app.dataset.current;
        app.innerHTML=`<div class="wrap" role="status">正在载入 ${b.id.toUpperCase()}…　<a href="books/${b.id}.pdf" download>下载 PDF ↓</a></div>`;
        scrollTo({top:0,behavior:'instant'});
        cache[b.id]=await json(b.id);
      }
      if(mine!==stamp)return;
      const d=cache[b.id].lessons.find(x=>x.id===id);
      const guide=d.primer && (anchor==='start'||anchor==='fit');
      if(guide){if(!$('.beginner')||app.dataset.current!==id)start(b,d)}
      else if(app.dataset.current!==id||!anchor||$('.beginner'))read(b,d);
      document.title=guide?'用六批订单训练第一个模型 · ML':d.title+' · '+b.id.toUpperCase();
    }else{app.innerHTML='<div class="wrap"><h1>未找到章节</h1><a href="#">返回学习中心</a></div>'}
    app.dataset.current=id;update();
    if(anchor==='fit'&&$('.beginner'))$('#fit-lab').scrollIntoView({behavior:'instant',block:'start'});
    else if(anchor&&/^(motion|demo|quiz|case|deep-[12]|ch-\d+)$/.test(anchor)&&document.getElementById(anchor)){
      document.getElementById(anchor).scrollIntoView({behavior:'instant',block:'start'});
    }else{scrollTo({top:0,behavior:'instant'});app.focus({preventScroll:true})}
  }catch(e){if(mine===stamp)error(e,b)}
}
function error(e,b){
  console.error(e);
  delete app.dataset.current;
  const ids=b?[b.id]:['cdt513','cdt516','cdt519','ml'];
  app.innerHTML=`<div class="wrap"><p role="alert">教材暂时无法载入。请检查网络，或直接下载阅读版。</p>
    <div class="actions"><button class="thin">重新加载</button>${ids.map(id=>`<a href="books/${id}.pdf" download>${id.toUpperCase()} PDF ↓</a>`).join(' ')}</div></div>`;
  app.querySelector('button').onclick=()=>b?render():location.reload();
}
try{
  catalog=await json('catalog');
  for(const b of catalog)for(const c of b.chapters)for(const d of c.lessons)index[d.id]={...d,group:c.title};
  load();await render();
  window.addEventListener('hashchange',render);
  document.addEventListener('click',e=>{
    const a=e.target.closest('a');
    if(a&&a.getAttribute('href')===(location.hash||'#'))render();
  });
}catch(e){error(e)}
