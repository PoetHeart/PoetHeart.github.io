import {trajectory} from './trace.js';
import './katex/katex.min.js';

const css=document.createElement('link');
css.rel='stylesheet';
css.href=new URL('./katex/katex.min.css',import.meta.url);
document.head.append(css);
const math=s=>s?globalThis.katex.renderToString(String(s),{throwOnError:true,displayMode:false,strict:'ignore',trust:false}):'';
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const still=()=>reduce.matches||document.documentElement.hasAttribute('data-still');
const fmt=v=>typeof v==='number' && Number.isFinite(v)?
  (Math.abs(v)>0 && (Math.abs(v)<1e-5||Math.abs(v)>1e8)?v.toExponential(4):String(+v.toFixed(8))):String(v??'—');
const names=['智能分步','手动逐步','连续播放'];
const speed=[.5,1,1.5,2];
const fmtStep=i=>String(i+1).padStart(2,'0');
const paint=(el,k,duration=460,delay=0)=>{if(!still()&&el?.animate)el.animate(k,{duration,delay,easing:'cubic-bezier(.2,.72,.24,1)',fill:'backwards'})};
function svg(body,title){
  return `<svg viewBox="0 0 480 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}">${body}</svg>`;
}
// Track the actual drawing primitives. Discrete, unrelated shapes enter separately.
function draw(target,content,slow){
  target.classList.remove('m-highlight');
  const old=target.firstElementChild;
  target.innerHTML=content;
  if(still()||!old||!slow)return;
  const prev=new Map(),tags='path,line,rect,text,circle,polygon,ellipse,polyline';
  function identify(el,i){return el.dataset.key||el.localName+':'+i}
  old.querySelectorAll(tags).forEach((el,i)=>prev.set(identify(el,i),el));
  const after=target.querySelectorAll(tags);
  after.forEach((el,i)=>{
    const last=prev.get(identify(el,i));
    if(last?.isEqualNode(el))return;
    const delay=Math.min(i*18,180);
    if(last && el.localName===last.localName && (el.dataset.key||el.localName==='circle'||el.localName==='rect'||(el.localName==='text'&&el.textContent===last.textContent))){
      const pos=(e,k)=>Number(e.getAttribute(k)||0);
      const sx=el.localName==='circle'?'cx':'x',sy=el.localName==='circle'?'cy':'y';
      const dx=pos(last,sx)-pos(el,sx),dy=pos(last,sy)-pos(el,sy);
      if((dx||dy)&&!el.getAttribute('transform')){
        paint(el,[{transform:`translate(${dx}px,${dy}px)`},{transform:'translate(0,0)'}],slow);
        return;
      }
      if(el.localName==='rect'&&pos(el,'height')>0&&pos(last,'height')!==pos(el,'height')){
        el.style.transformBox='fill-box';el.style.transformOrigin='bottom';
        paint(el,[{transform:`scaleY(${pos(last,'height')/pos(el,'height')})`},{transform:'scaleY(1)'}],slow);
        return;
      }
    }
    if(['path','line','polyline'].includes(el.localName)&&!el.getAttribute('stroke-dasharray')&&(!el.hasAttribute('fill')||el.getAttribute('fill')==='none')){
      const len=el.getTotalLength();
      paint(el,[{strokeDasharray:`${len} ${len}`,strokeDashoffset:len},{strokeDasharray:`${len} ${len}`,strokeDashoffset:0}],slow,delay);
    }else{
      paint(el,[{opacity:.15},{opacity:1}],slow*.78,delay);
    }
  });
}
function tokens(root){
  return [...root.querySelectorAll('.katex-html span')].filter(x=>!x.children.length&&x.textContent.trim());
}
// Preserve matching symbols during a derivation, emphasize newly introduced terms.
function sizeMath(root){
  for(const el of root.querySelectorAll('.m-eq')){
    el.style.removeProperty('font-size');
    if(!el.clientWidth)continue;
    if(el.scrollWidth>el.clientWidth+1){
      const px=parseFloat(getComputedStyle(el).fontSize);
      el.style.fontSize=Math.max(14,Math.floor(px*el.clientWidth/el.scrollWidth))+'px';
    }
    if(el.scrollWidth>el.clientWidth+2){
      el.tabIndex=0;el.title='左右滑动查看完整公式';
      el.parentElement.classList.add('m-wide');
    }else{
      el.parentElement.classList.remove('m-wide');
      el.removeAttribute('title');
    }
  }
}
function derive(root,markup,move){
  root.innerHTML=markup;
  sizeMath(root);
  const slots=new Map();
  for(const el of tokens(root.querySelector('.m-was'))){
    if(!slots.has(el.textContent))slots.set(el.textContent,[]);
    slots.get(el.textContent).push(el);
  }
  const marks=tokens(root.querySelector('.m-now'));
  marks.forEach((el,i)=>{
    const orig=slots.get(el.textContent)?.shift();
    if(!orig)el.classList.add('m-fresh');
    if(!move||still())return;
    if(orig){
      const a=orig.getBoundingClientRect(),b=el.getBoundingClientRect();
      if(!a.width||!b.width)return;
      el.style.display='inline-block';
      paint(el,[{opacity:.1,transform:`translate(${a.left-b.left}px,${a.top-b.top}px)`},{opacity:1,transform:'translate(0px,0px)'}],500);
    }else paint(el,[{opacity:.1,background:'#d6f092'},{opacity:1,background:'transparent'}],760,Math.min(280,i*25));
  });
}
export function mount(host,scene,d,esc){
  const $=selector=>host.querySelector(selector);

  const {params}=scene;
  const defaults=Object.fromEntries(params.map(t=>[t.key,t.value]));
  const first=scene.frames(defaults,()=>defaults);
  const count=first.length;
  const make=timeline=>{
    const at=i=>timeline[Math.min(count-1,Math.max(0,i))];
    const frames=scene.frames(at(count-1),at);
    if(frames.length!==count)throw Error('Step count');
    return {timeline,frames};
  };
  const initial=()=>make(Array(count).fill(defaults));
  let run=initial(),old=null,preview=null,idx=0,timer=null,mode=0,rate=1,live=false,changes='',lastTrigger=null;
  let shown=run,previous=null;
  const dialog=document.createElement('dialog');
  dialog.className='m-dialog';
  dialog.setAttribute('aria-label',scene.title);
  const home=host.parentElement;
  const number=+d.id.slice(3);
  const source=number===34?'论文报告值':number===36?'原文公式核算':number>=37?(number===38?'模拟订单 · 已有实测':'已有实验复核'):'教学算例';
  const input=t=>`<label class="m-field"><span>${esc(t.label)}${t.options?'':`<output for="motion-${t.key}"></output>`}</span>
    ${t.options?`<select id="motion-${t.key}" data-p="${t.key}">${t.options.map(([v,k])=>`<option value="${v}">${esc(k)}</option>`).join('')}</select>`:
    `<input id="motion-${t.key}" data-p="${t.key}" type="range" min="${t.min}" max="${t.max}" step="${t.step}" value="${t.value}">`}
  </label>`;
  host.classList.add('m-player');
  host.innerHTML=`<div class="m-head">
    <div><small>${d.id.toUpperCase()}　/　${source}</small><h2>${esc(scene.title)}</h2></div>
    <button data-a="expand" aria-expanded="false">⛶　展开</button>
    </div>
    <div class="m-rail" aria-label="选择讲解步骤"></div>
    <div class="m-stephead"><span class="m-no"></span><strong></strong><small class="m-status"></small></div>
    <div class="m-stage"><div class="m-formula"></div><div class="m-graph" tabindex="0"></div></div>
    <div class="m-comment"><span class="m-mark" aria-hidden="true"></span><div><p class="m-why"></p></div></div>
    <div class="m-controls">
      <div class="m-transport"><button data-a="prev" aria-label="上一步" title="上一步">‹</button><button data-a="play"></button><button data-a="next" aria-label="下一步" title="下一步">›</button></div>
      <div class="m-settings"><select aria-label="播放方式" class="m-mode">${names.map((s,i)=>`<option value="${i}">${s}</option>`).join('')}</select>
      <select aria-label="播放速度" class="m-speed">${speed.map(v=>`<option value="${v}" ${v===1?'selected':''}>${v}×</option>`).join('')}</select>
      <button data-a="reset" title="恢复初始参数与第一步">重置</button></div>
    </div>
    <div class="m-tools"><div class="m-toolhead"><strong>调节参数</strong>${params.some(t=>t.live)?
      '<select class="m-policy" aria-label="修改参数后"><option value="0">对比重算</option><option value="1">从当前步骤继续</option></select>':'<span>对比重算</span>'}</div>
      <div class="m-fields">${params.map(input).join('')}</div>
      <p class="m-tip" hidden></p>
      <p class="m-alert" role="alert" hidden></p>
    </div>
    <div class="m-results"></div>
    <div class="m-compare"></div>
    <details class="m-steps"><summary>逐步推导与文字记录</summary><ol></ol></details>
    <span role="status" aria-live="polite" class="m-sr"></span>`;
  const button=a=>$(`[data-a="${a}"]`);
  function state(){
    const end=idx===count-1;
    host.classList.toggle('m-running',!!timer);
    button('play').textContent=timer?'Ⅱ　暂停':end?'↻　重播':mode===1?'下一步 →':idx?'▶　继续':'▶　播放';
    button('prev').disabled=!idx;
    button('next').disabled=end;
    $('.m-status').textContent=timer?'播放中':end?'讲解结束':mode===0&&shown.frames[idx].pause?'关键步骤 · 已暂停':mode===1?'手动逐步':idx?'已暂停':'准备就绪';
  }
  let progress,lastChange='';
  function pause(){
    progress?.cancel();
    clearTimeout(timer);timer=null;state();
  }
  function schedule(){
    clearTimeout(timer);
    if(idx===count-1||mode===1){pause();return}
    const ms=Math.max(2850,Math.min(12500,shown.frames[idx].why.length*126+1400))/rate;
    progress?.cancel();
    if(!still()){
      const bar=$('.m-rail [aria-current="step"] i');
      progress=bar.animate([{backgroundSize:'0% 100%'},{backgroundSize:'100% 100%'}],{duration:ms,fill:'forwards'});
    }
    timer=setTimeout(()=>{
      if(!host.isConnected||document.hidden){pause();return}
      idx++;
      const stop=idx===count-1||mode===0&&run.frames[idx].pause;
      if(stop)pause();
      sync(true);
      if(!stop)schedule();
    },ms);
    state();
  }
  function go(i){
    pause();idx=Math.max(0,Math.min(count-1,i));sync(true);
  }
  function play(){
    if(timer){pause();return}
    if(idx===count-1){go(0);if(mode===1)return}
    if(mode===1){go(idx+1);return}
    if(!still()&&idx===0){
      paint($('.m-graph svg'),[{opacity:.35},{opacity:1}],470);
      paint($('.m-now'),[{opacity:.4,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],450);
    }
    schedule();
  }
  const label=(t,v)=>t.options?t.options.find(([x])=>x===v)?.[1]??v:fmt(v)+(t.unit?' '+t.unit:'');
  function controls(){
    for(const t of params){
      const node=$(`[data-p="${t.key}"]`);
      const value=shown.timeline[live&&t.live?Math.min(count-1,idx+1):count-1][t.key];
      node.value=String(value);
      if(!t.options){
        node.previousElementSibling.querySelector('output').textContent=label(t,value);
        node.setAttribute('aria-valuetext',label(t,value));
      }
      node.disabled=live&&t.live&&idx===count-1;
    }
    const tip=$('.m-tip');
    tip.hidden=!live;
    if(live)tip.textContent=idx===count-1?'已经到达末步。回退到要修改的位置，或选择对比重算。':
      `若再次修改，${params.filter(t=>t.live).map(t=>t.label).join('、')}从第 ${idx+2} 步起生效，保留之前的计算。其余设置从头重算。`;
  }
  function compare(f,b){
    const stats=f.stats,prior=b?.stats;
    const cell=x=>esc(fmt(x));
    const delta=(x,y)=>typeof x==='number'&&typeof y==='number'&&isFinite(x-y)?(x-y>0?'+':'')+fmt(+(x-y).toPrecision(10)):'—';
    const box=$('.m-results');
    box.innerHTML=b?`<div class="m-report">${esc(changes)}<button data-a="clear">结束对比</button></div>
      <div class="m-over"><table><thead><tr><th>第 ${idx+1} 步</th><th>原值</th><th>新值</th><th>变化</th></tr></thead>
      <tbody>${[...new Set([...Object.keys(stats),...Object.keys(prior)])].map(k=>`<tr><th>${esc(k)}</th><td>${cell(prior[k])}</td><td>${cell(stats[k])}</td><td>${delta(stats[k],prior[k])}</td></tr>`).join('')}</tbody></table></div>`:
      `<dl>${Object.entries(stats).map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${cell(v)}</dd></div>`).join('')}</dl>`;
    if(b)box.insertAdjacentHTML('beforeend',trajectory(d.id,previous,shown,idx));
    const pair=$('.m-compare');
    pair.hidden=!b;
    pair.innerHTML=b?`<figure><figcaption>原设置 · ${esc(b.name)}</figcaption>${svg(b.svg,'原设置')}</figure><figure><figcaption>新设置 · ${esc(f.name)}</figcaption>${svg(f.svg,'新设置')}</figure>`:'';
  }


  function notes(){
    if(!$('.m-steps').open)return;
    $('.m-steps ol').innerHTML=shown.frames.map((f,i)=>`<li><button data-jump="${i}">${esc(f.name)}</button><div class="m-eq">${math(f.formula)}</div>${esc(f.why)}<br><small>${Object.entries(f.stats).map(([k,v])=>esc(k)+' '+esc(fmt(v))).join('　·　')}</small></li>`).join('');
  }
  function sync(move=false,testing=false){
    shown=preview??run;
    previous=testing?run:old;
    if(number>=37){
      const trial=number===38?shown.timeline[0].cost!==5:params.some(t=>t.value!==shown.timeline[0][t.key]);
      $('.m-head small').textContent=d.id.toUpperCase()+'　/　'+(trial?'改参试算 · 原记录保留':source);
    }
    const f=shown.frames[idx],before=shown.frames[idx-1],other=previous?.frames[idx];
    const markup=`<div class="m-was" ${!before?'hidden':''}><small>上一步</small><div class="m-eq">${math(before?.formula)}</div></div>
      <div class="m-now"><small>${idx?'这一步':'初始条件'}</small><div class="m-eq" tabindex="0">${math(f.formula)}</div></div>
      ${f.focus?`<button data-a="look" title="定位图中对应的量">${math(f.focus)} <span>看图 ↗</span></button>`:''}`;
    host.dataset.step=idx;
    const rail=$('.m-rail');
    if(!rail.children.length)rail.innerHTML=shown.frames.map((_,i)=>`<button data-jump="${i}"></button>`).join('');
    [...rail.children].forEach((b,i)=>{
      const step=shown.frames[i];
      b.setAttribute('aria-current',i===idx?'step':'false');
      b.className=i<=idx?'played':'';
      b.title='第 '+(i+1)+' 步 · '+step.name+(step.pause?'（智能停顿）':'');
      b.setAttribute('aria-label',b.title);
      b.innerHTML=`<i></i>${step.pause?'<em></em>':''}`;
    });
    $('.m-no').textContent=fmtStep(idx)+' / '+fmtStep(count-1);
    $('.m-stephead strong').textContent=f.name;
    draw($('.m-graph'),svg(f.svg,esc(f.name)),move?Math.min(740,570/rate):0);
    derive($('.m-formula'),markup,move);
    $('.m-why').textContent=f.why;
    $('.m-mark').textContent=f.pause?'◆':'↳';
    if(move)paint($('.m-why'),[{opacity:.3,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}]);
    if(f.focus){
      const focus=tokens(button('look')).map(x=>x.textContent).filter(x=>/[A-Za-zΑ-Ωα-ω]/.test(x));
      for(const el of tokens($('.m-now'))){
        if(focus.includes(el.textContent))el.classList.add('m-symbol');
      }
    }
    if(!testing)$('.m-sr').textContent=`第 ${idx+1} 步，${f.name}。${f.why}`;
    compare(f,other);
    controls();state();notes();
  }
  function adjust(node,commit){
    const t=params.find(t=>t.key===node.dataset.p);
    const value=Number(node.value);
    if(!t)return;
    pause();
    const from=live&&t.live?idx+1:0;
    if(from>=count)return;
    const reference=run.timeline[from][t.key];
    if(value===reference){
      preview=null;changes=lastChange;
      sync();return;
    }
    const alert=$('.m-alert');
    alert.hidden=true;
    try{
      if(!Number.isFinite(value)||!node.validity.valid)throw Error();
      const times=run.timeline.map((step,i)=>i<from?step:{...(from?step:run.timeline[count-1]),[t.key]:value});
      const candidate=make(times);
      changes=`${commit?'':'预览 · '}${t.label}　${label(t,reference)} → ${label(t,value)}　${from?'从第 '+(from+1)+' 步生效':'从起点重算'}`;
      if(commit){
        old=run;run=candidate;preview=null;lastChange=changes;
      }else preview=candidate;
      sync(commit,!commit);
    }catch{
      preview=null;alert.textContent='此设置超出有效范围，保留上一次结果。请更换参数。';alert.hidden=false;sync();
    }
  }
  function look(){
    const graph=$('.m-graph'),focus=shown.frames[idx].focus;
    const needle=focus?tokens(button('look')).map(x=>x.textContent).join('').replace(/[^\p{Letter}\d]/gu,''):'';
    const labels=[...graph.querySelectorAll('text')];
    const literal=needle.replace(/[0-9]/g,'');
    const direct=literal?labels.filter(el=>el.textContent.includes(literal)):[];
    const items=direct.length?direct:[...graph.querySelectorAll('circle,rect,path,line,polygon,text')].filter(el=>
      [el.getAttribute('fill'),el.getAttribute('stroke')].some(v=>['#087660','#315caa','#b34330','#95600e'].includes(v)));
    const legend=document.createElement('span');
    legend.className='m-key';
    legend.innerHTML=math(focus)+' · '+esc(shown.frames[idx].name);
    graph.querySelector('.m-key')?.remove();graph.append(legend);
    graph.focus({preventScroll:true});
    graph.classList.add('m-highlight');
    for(const el of items)el.classList.add('traced');
    graph.onblur=()=>{legend.remove();graph.classList.remove('m-highlight');items.forEach(e=>e.classList.remove('traced'))};
    if(!still())paint(graph,[{background:'#dbefba'},{background:'#f6faf7'}],750);
  }
  function expand(){
    if(dialog.open){collapse();return}
    lastTrigger=button('expand');
    home.style.minHeight=home.offsetHeight+'px';
    document.body.append(dialog);dialog.append(host);
    dialog.showModal();
    document.documentElement.classList.add('m-locked');
    lastTrigger.textContent='×　收起';lastTrigger.setAttribute('aria-expanded','true');
    lastTrigger.focus({preventScroll:true});
  }
  function collapse(){
    if(dialog.open)dialog.close();
    document.documentElement.classList.remove('m-locked');
    home.append(host);dialog.remove();home.style.minHeight='';
    button('expand').textContent='⛶　展开';button('expand').setAttribute('aria-expanded','false');
    lastTrigger?.focus({preventScroll:true});
  }
  dialog.oncancel=e=>{e.preventDefault();collapse()};
  function background(){if(document.hidden)pause()}
  document.addEventListener('visibilitychange',background);
  $('.m-steps').ontoggle=notes;
  host.onkeydown=e=>{
    if(e.target.closest('input,select,summary,details'))return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();go(idx+(e.key==='ArrowLeft'?-1:1));
    }
  };
  host.onclick=e=>{
    if(e.target.closest('.m-symbol')){look();return}
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.jump!==undefined){go(+b.dataset.jump);return}
    switch(b.dataset.a){
      case 'play':play();break;
      case 'prev':go(idx-1);break;
      case 'next':go(idx+1);break;
      case 'look':look();break;
      case 'clear':old=null;sync();break;
      case 'expand':expand();break;
      case 'reset':
        old=preview=null;changes=lastChange='';run=initial();live=false;
        if($('.m-policy'))$('.m-policy').value='0';
        $('.m-alert').hidden=true;go(0);break;
    }
  };
  host.oninput=e=>{
    if(e.target.matches('input[data-p]'))adjust(e.target,false);
  };
  host.onchange=e=>{
    const node=e.target;
    if(node.matches('[data-p]'))adjust(node,true);
    if(node.matches('.m-policy')){pause();live=!!Number(node.value);controls()}
    if(node.matches('.m-mode')){
      mode=+node.value;
      if(mode===1)pause();
      else if(timer)schedule();
      state();
    }
    if(node.matches('.m-speed')){rate=+node.value;if(timer)schedule()}
  };
  sync();
  let lastWidth,resizeFrame;
  const resize=new ResizeObserver(([entry])=>{
    if(lastWidth===entry.contentRect.width)return;
    lastWidth=entry.contentRect.width;
    cancelAnimationFrame(resizeFrame);
    resizeFrame=requestAnimationFrame(()=>{
      if(host.isConnected)sizeMath($('.m-formula'));
    });
  });
  resize.observe(host);
  document.fonts.ready.then(()=>{if(host.isConnected)sizeMath($('.m-formula'))});
  host.dataset.lesson=d.id;
  return {pause,destroy(){
    pause();if(dialog.open)collapse();
    cancelAnimationFrame(resizeFrame);resize.disconnect();document.removeEventListener('visibilitychange',background);
  }};
}
