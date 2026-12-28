// Each stage uses the same scenario and units as the adjacent comparison table.
export function experiment(el,d,esc){
  let stage=0, at=1, timer;
  const num=n=>n.toLocaleString('en-US',{maximumFractionDigits:5});
  const col=i=>esc(d.columns[i]);
  el.innerHTML=`<div class="kicker">LAB　/　模拟数据</div><h2>${esc(d.title)}</h2><p>${esc(d.setup)}</p>
  <div class="params" role="group" aria-label="${esc(d.variable)}"><strong>${esc(d.variable)}</strong>
  ${d.rows.map(([name],i)=>`<button data-param="${i}">${esc(name)}</button>`).join('')}</div>
  <div class="stages">${d.columns.map((c,i)=>`<button data-stage="${i}"><small>0${i+1}</small>${col(i)}</button>`).join('')}</div>
  <div class="viz"></div><div class="log" role="status"></div>
  <div class="controls"><button data-act="play">播放</button><button data-act="prev">上一步</button><button data-act="next">下一步</button><button data-act="reset">重置</button></div>
  <div class="matrix"><table><caption>三种情景对照</caption><thead><tr><th>${esc(d.variable)}</th>${d.columns.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead>
  <tbody>${d.rows.map(([name,vals],i)=>`<tr data-line="${i}"><th scope="row">${esc(name)}</th>${vals.map(v=>`<td>${num(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  <p class="take">${esc(d.take)}</p>`;
  const get=s=>el.querySelector(s);
  const play=get('[data-act=play]');
  function stop(){clearInterval(timer);timer=undefined;play.textContent='播放'}
  function bars(){
    const vals=d.rows.map(r=>r[1][stage]);
    const lo=Math.min(0,...vals),hi=Math.max(0,...vals),range=hi-lo||1;
    return d.rows.map(([label],i)=>`<div class="bar ${i===at?'active':''}"><span>${esc(label)}</span><div><i style="left:${100*(-lo+Math.min(0,vals[i]))/range}%;width:${100*Math.abs(vals[i])/range}%"></i><u style="left:${100*-lo/range}%"></u></div><b>${num(vals[i])}</b></div>`).join('');
  }
  function diagram(vals){
    if(d.kind==='alarm'){
      const [fp,fn]=vals;
      const dots=(n,k)=>Array.from({length:n},(_,i)=>`<i class="${i<k?'error':''}"></i>`).join('');
      return `<div class="devices" data-step="${stage}"><div>正常 90 台 · 误报 ${fp}<div>${dots(90,fp)}</div></div><div>故障 10 台 · 漏报 ${fn}<div>${dots(10,fn)}</div></div></div>`;
    }
    if(d.kind==='attention'){
      const p=vals[1];
      return `<div class="weights"><span style="flex:${1-p}">v₁ · ${((1-p)*100).toFixed(1)}%</span><span style="flex:${p}">v₂ · ${(p*100).toFixed(1)}%</span><s>v₃</s></div>`;
    }
    if(d.kind==='flow'||d.kind==='funnel'){
      const flow=d.kind==='flow';
      return `<div class="flow">${(flow?['来单 50','装配 '+vals[0],'打包上限 45','产出 '+vals[1]]:['访客 2,000','结账 '+vals[0],'付款 '+vals[1]]).map((x,i)=>`<span class="${i<=stage+1?'lit':''}">${x}</span>`).join('<i>→</i>')}</div>`;
    }
    if(d.kind==='curve'){
      const xs=[4,vals[0],vals[1]],points=xs.map(x=>[150+14*x,100-1.1*x*x]);
      return `<svg class="parabola" viewBox="0 0 300 108" role="img" aria-label="损失曲线与更新位置"><path d="M0 100H300M150 0V100" stroke="#9aa198"/><path d="M24 10.9Q150 189.1 276 10.9" stroke="currentColor" stroke-width="2" fill="none"/><polyline points="${points.slice(0,stage+2).join(' ')}" stroke="#db6814" fill="none" stroke-dasharray="3 3"/>${points.slice(0,stage+2).map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="4" fill="${i?'#e97226':'#182a1e'}"/>`).join('')}</svg>`;
    }
    return '';
  }
  function sync(){
    const [label,values,logs]=d.rows[at];
    for(const x of el.querySelectorAll('[data-param]'))x.setAttribute('aria-pressed',String(+x.dataset.param===at));
    for(const x of el.querySelectorAll('[data-stage]'))x.setAttribute('aria-pressed',String(+x.dataset.stage===stage));
    for(const x of el.querySelectorAll('[data-line]')){
      x.classList.toggle('current',+x.dataset.line===at);
      [...x.children].forEach((c,i)=>c.classList.toggle('focus',i===stage+1));
    }
    get('.viz').innerHTML=diagram(values)+bars();
    get('.log').innerHTML=`<strong>${stage+1} / 3　${col(stage)}　${num(values[stage])}</strong><div>${esc(logs[stage])}</div>`;
    get('[data-act=prev]').disabled=stage===0;
    get('[data-act=next]').disabled=stage===2;
  }
  el.onclick=e=>{
    const button=e.target.closest('button');
    if(!button)return;
    const {param,stage:step,act}=button.dataset;
    const running=!!timer;stop();
    if(param!==undefined)at=+param;
    if(step!==undefined)stage=+step;
    if(act==='prev')stage=Math.max(0,stage-1);
    if(act==='next')stage=Math.min(2,stage+1);
    if(act==='reset'){stage=0;at=1}
    if(act==='play'&&!running){
      if(stage===2)stage=0;
      play.textContent='暂停';
      timer=setInterval(()=>{
        if(!el.isConnected){stop();return}
        stage++;sync();if(stage===2)stop();
      },2400);
    }
    sync();
  };
  sync();
}
