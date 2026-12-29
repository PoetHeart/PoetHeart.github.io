import {F,P,O,n,txt,line,box,dot,path,arrow,ink,teal,red,blue,muted,pale} from './pen.js'
const tex=String.raw
export default {
  title:'同一个谷底，为何有时越走越远？',
  params:[O('ex','损失函数',0,[[0,'正文 · 2(w−3)²'],[1,'原演示 · w²/2']]),P('eta','学习率 η',.2,0,2.5,.05,'',true)],
  frames(p,at){
    const c=p.ex?0:3,L=p.ex?1:4,initial=p.ex?4:0
    const loss=w=>L*(w-c)**2/2,grad=w=>L*(w-c)
    const trace=[initial],label=p.ex?'w² / 2':'2(w − 3)²'
    // Scale from the visible prefix only. Future edits cannot affect past frames.
    function view(i){
      const w=trace.at(-1),extent=Math.max(...trace.map(v=>Math.abs(v-c)))*1.18
      const X=v=>223+179*(v-c)/extent, Y=v=>226-186*v/loss(c+extent)
      const x=X(w),y=Y(loss(w))
      let svg=txt(18,16,'f(w) = '+label,ink,17,'start',650)+txt(460,16,'更新 '+(trace.length-1)+' 次',muted,16,'end')
      svg+=line(24,226,445,226)+line(X(c),36,X(c),238,muted,1,'4 5')
      svg+=txt(460,225,'w')+txt(223,251,c,ink,16)+txt(43,251,n(c-extent,2),muted,15)+txt(403,251,n(c+extent,2),muted,15)
      svg+=path('M44 40 Q223 412 402 40',teal,3)
      if(i===1){
        const slope=-(w-c)*372/(179*extent)
        svg+=line(x-26,y-26*slope,x+26,y+26*slope,red,3)
      }
      trace.forEach((v,j)=>{
        const cx=X(v),cy=Y(loss(v))
        if(j>0){
          const prev=trace[j-1],px=X(prev),py=Y(loss(prev)),last=j===trace.length-1
          if(Math.hypot(px-cx,py-cy)>9) svg+=arrow(px,py,cx,cy,last?red:blue,last?3:1.6)
        }
        svg+=dot(cx,cy,5,blue,'white')
      })
      svg+=line(x,y,x,225,red,1.5,'5 5')+dot(x,y,7,red,'white').replace('<circle','<circle data-key="iterate"')
      const fmt=a=>Math.abs(a)>1e5||Math.abs(a)>0&&Math.abs(a)<1e-4?a.toExponential(2):n(a,4)
      return svg+txt(226,16,'w = '+fmt(w),red,16)+txt(226,43,'f = '+fmt(loss(w)),ink,16)
    }
    const frames=[
      F('确定起点',p.ex?tex`f(w)=\tfrac12 w^2,\quad w_0=4`:tex`f(w)=2(w-3)^2,\quad w_0=0`,'红点标出起点，竖虚线穿过最小值位置。横轴是权重，纵向高度是损失。若轨迹超出原范围，坐标刻度随之扩展。',view(0),{'起点':initial,'初始损失':loss(initial)},false,'w_0'),
      F('求切线斜率',p.ex?tex`f'(w)=w,\quad f''(w)=1`:tex`f'(w)=4(w-3),\quad f''(w)=4`,'切线斜率就是一阶导数。沿负梯度迈出小步可以减少损失。这里的二阶导数恒等于 '+L+'，它决定了允许多大的步长。',view(1),{'梯度':grad(initial),'曲率 L':L},false,"f'(w)")
    ]
    let crossed=false
    for(let k=1;k<=5;k++){
      const eta=at(k+1).eta,prev=trace.at(-1),g=grad(prev),w=prev-eta*g,r=1-L*eta
      const firstCross=!crossed&&r<0&&prev!==c
      if(firstCross)crossed=true
      trace.push(w)
      const why=prev===c?'已经到达谷底，梯度为零，改变学习率也无法使点离开。':eta===0?'学习率为零，更新量也为零。':r===0?'倍率为零，这个二次函数一步就到谷底。':r===-1?'误差反号但距离不变。保持这个学习率，点会在谷底两侧等幅振荡。':r< -1?'误差反号，距离变为上一步的 '+n(-r)+' 倍。继续用此学习率会发散。':r<0?'越过谷底，但距离缩小。保持此学习率会振荡收敛。':'误差同号且逐步缩小。保持此学习率会从谷底同一侧靠近。'
      const intro=['','用旧权重减去学习率与梯度的乘积。','两边都减去最优权重，误差每步乘 1 − ηL。','用绝对值判断距离，用正负号判断方向。','比较同一步的损失，误差倍率的平方就是损失倍率。','固定学习率且起点不在谷底时，收敛条件是 0 < η < '+n(2/L)+'。'][k]
      const formulas=[null,tex`w_1=${prev}-${n(eta)}(${n(g)})=${n(w)}`,tex`e_t=w_t-${c},\quad e_2=(1-${L}\eta)e_1`,tex`\lvert e_3\rvert=${n(Math.abs(r))}\lvert e_2\rvert`,tex`f(w_4)=${n(r*r,4)}\, f(w_3)`,tex`|1-${L}\eta|<1\iff 0<\eta<${n(2/L)}`]
      frames.push(F('更新 '+k+' · '+['','沿负梯度移动','递推误差','检查距离','比较损失','判断稳定性'][k],formulas[k],intro+why,view(k+1),{'权重 w':w,'损失':loss(w),'学习率 η':eta,'误差倍率':r},k===1||(k<5&&firstCross),k===1?'w_1':tex`\eta`))
    }
    return frames
  }
}
