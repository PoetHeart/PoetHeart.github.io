// Standalone sections: links remain shareable, exercise reveals stay in memory.
export function explanations(d, escape, intro=false){
  const pages=intro?d.primer:d.deep;
  if(!pages?.length)return '';
  return pages.map((page,i)=>{
    const key=(intro?'step':'deep')+'-'+(i+1);
    const refs=(page.refs||[]).map(([title,url])=>`<a href="${escape(url)}" target="_blank" rel="noopener">${escape(title)} ↗</a>`).join('　·　');
    return `<section class="explain" id="${key}">
      <div class="kicker">${intro?'导学':'深入讲解'}　0${i+1} / 0${pages.length}</div>
      <h2>${escape(page.title)}</h2>
      ${page.parts.map(([title,text],j)=>`<h3><span>0${j+1}</span>${escape(title)}</h3><p>${escape(text)}</p>`).join('')}
      ${page.code?`<div class="code-sample"><div>Python 核对　<a href="labs.zip" download>下载实验包 ↓</a></div><pre><code>${escape(page.code)}</code></pre></div>`:''}
      ${intro&&i===1?'<div id="fit-lab"></div>':''}
      ${intro?practice(page,escape):'<a class="to-motion" href="#'+d.id+'/motion">↖ 回看本节动画</a>'}
      ${refs?`<div class="further">延伸阅读　${refs}</div>`:''}
    </section>`;
  }).join('');
}

export function trainingLab(node){
  let stage=0;
  const x=[1,2,3,4,5,6],y=[7,9,10,14,15,21];
  const points=x.map(a=>42+65*a),Y=b=>238-7*b;
  const fmt=n=>String(+n.toFixed(3));
  node.innerHTML=`<div class="kicker">模拟车间　/　6 批订单</div>
  <h3>调整一条预测线</h3>
  <p>拖动斜率和截距，观察训练误差。先使绿色直线贴近前四个点，再查看后两批数据。</p>
  <div class="fit-sliders">
    <label>斜率 w（分钟/件）<output for="slope"></output><input id="slope" type="range" value="0" min="0" max="3" step="0.1"></label>
    <label>截距 b（分钟）<output for="offset"></output><input id="offset" type="range" value="10" min="0" max="10" step="0.1"></label>
  </div>
  <div class="fit-chart"></div>
  <div class="fit-caption"><span>● 实际用时</span><span>━ 预测</span><span>┄ 基线 10 分钟</span></div>
  <div class="fit-result" role="status"></div>
  <div class="fit-actions"><button data-fit="ols">拟合训练集</button><button data-fit="show" class="solid">查看验证批次</button><button data-fit="reset">重置</button></div>
  <details><summary>逐批核算</summary><div class="fit-values"></div></details>`;
  const get=s=>node.querySelector(s);
  const w=get('#slope'),b=get('#offset'),show=get('[data-fit="show"]');
  function draw(){
    const slope=+w.value, intercept=+b.value;
    const predicted=x.map(a=>a*slope+intercept),errors=predicted.map((a,i)=>a-y[i]);
    const score=errors.slice(0,4).reduce((s,k)=>s+k*k,0)/4;
    const mae=errors.slice(0,4).reduce((s,k)=>s+Math.abs(k),0)/4;
    const count=4+stage;
    get('output[for="slope"]').value=fmt(slope);
    get('output[for="offset"]').value=fmt(intercept);
    w.disabled=b.disabled=get('[data-fit="ols"]').disabled=stage>0;
    show.textContent=stage===0?'查看验证批次':stage===1?'查看测试批次':'测试已完成';
    show.disabled=stage===2;
    const validation=fmt(Math.abs(errors[4])),test=fmt(Math.abs(errors[5]));
    get('.fit-chart').innerHTML=`<svg viewBox="0 0 475 276" role="img" aria-label="件数和用时的散点图，已揭示 ${count} 个样本。可展开逐批核算表。">
      <rect x="335" y="12" width="65" height="226" fill="#e4effb"/><rect x="400" y="12" width="65" height="226" fill="#fcf0d8"/>
      ${[0,5,10,15,20,25].map(v=>`<path d="M42 ${Y(v)}H465" stroke="#c3ccc5" stroke-dasharray="3 4"/><text x="30" y="${Y(v)+5}" text-anchor="end">${v}</text>`).join('')}
      <path d="M42 12V238H465" fill="none" stroke="#43554b"/>
      <text x="50" y="28">分钟</text><text x="189" y="28" text-anchor="middle">训练</text>
      <text x="367" y="28" text-anchor="middle">验证</text><text x="432" y="28" text-anchor="middle">测试</text>
      <path d="M42 ${Y(10)}H465" stroke="#a86422" stroke-width="2.3" stroke-dasharray="6 4"/>
      <path d="M42 ${Y(intercept)}L432 ${Y(predicted[5])}" stroke="#1e7251" stroke-width="3" fill="none"/>
      <text x="42" y="260">件数</text>
      ${points.map((cx,i)=>`<text x="${cx}" y="260" text-anchor="middle">${i+1}</text>
        ${i<count?`<path d="M${cx} ${Y(predicted[i])}V${Y(y[i])}" stroke="#bd4d30" stroke-width="2.8"/><circle cx="${cx}" cy="${Y(y[i])}" r="5.5" fill="#17231f"/>`:`<text x="${cx}" y="${Y(predicted[i])<130?184:95}" text-anchor="middle" fill="#526057">?</text>`}`).join('')}
    </svg>`;
    get('.fit-result').innerHTML=`<b>预测 = ${fmt(intercept)} + ${fmt(slope)} × 件数</b>
      <div>训练 MSE = ${fmt(score)} 分钟²　<span>MAE = ${fmt(mae)} 分钟</span></div>
      <div>${stage===0?(Math.abs(score-.45)<1e-6?'已达到这四批数据的最小训练 MSE。':'细红线表示单批误差的大小。查看验证批次后将锁定系数。'):`验证批次预测 ${fmt(predicted[4])} 分钟，实际 15，绝对误差 ${validation} 分钟。`}</div>
      ${stage===1?'<div>保留你的直线进行测试。基线的验证绝对误差是 5 分钟。</div>':''}
      ${stage===2?`<div>测试批次预测 ${fmt(predicted[5])} 分钟，实际 21，绝对误差 ${test} 分钟。基线的测试绝对误差是 11 分钟。</div><div>现在已看过答案。重置只供练习，不能把这批订单再次当作独立测试。</div>`:''}`;
    get('.fit-values').innerHTML=`<table><thead><tr><th>件数</th><th>预测</th><th>实际</th><th>预测减实际</th></tr></thead><tbody>${x.map((a,i)=>`<tr><th>${a}</th><td>${fmt(predicted[i])}</td><td>${i<count?y[i]:'待揭晓'}</td><td>${i<count?fmt(errors[i]):'—'}</td></tr>`).join('')}</tbody></table>`;
  }
  node.oninput=draw;
  node.onclick=e=>{
    const act=e.target.closest('button')?.dataset.fit;
    if(!act)return;
    if(act==='ols'&&stage===0){w.value=2.2;b.value=4.5}
    if(act==='reset'){stage=0;w.value=0;b.value=10}
    if(act==='show'&&stage<2)stage++;
    draw();
  };
  draw();
}

function practice(page,escape,num=''){
  return `<div class="practice"><b>${num||"试着回答"}</b><p>${escape(page.q)}</p>
        <details><summary>查看解题过程</summary><p>${escape(page.solution)}</p></details>
      </div>`;
}
export function exercises(d,escape){
  if(!d.deep?.length)return '';
  return '<section class="end-practice"><h2>节末练习</h2>'+d.deep.map((page,i)=>practice(page,escape,'推理题 0'+(i+1)+' · '+escape(page.title))).join('')+'</section>';
}
