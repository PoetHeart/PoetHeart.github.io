import {F,O,n,txt,box,grid,arrow,ink,teal,blue,muted,pale} from './pen.js'
import {seq,r,cap,chip,total} from './c-art.js'

export default {
 title:'从一行点积到加权和',
 params:[O('q','查询与场景',0,[[0,'第 1 行'],[1,'第 2 行'],[2,'原掩码例']]),O('v','第三个值',5,[[5,'5'],[10,'10'],[100,'100'],[10000,'10,000']]),O('scale','缩放',1,[[1,'除以 √2'],[0,'直接点积']])],
 frames({q,v,scale}){
  const mask=q===2,s=Math.SQRT2,V=[2,8,v],Q=mask?[[1,1]]:[[s,0],[0,s]],K=mask?[[1,0],[1,1],[4,4]]:[[1,0],[0,1],[0,0]]
  const i=mask?0:q,raw=Q.map(([a,b])=>K.map(([u,w])=>a*u+b*w)),score=raw.map(row=>row.map(d=>d/(scale?s:1)))
  const den=score.map(row=>total(row.map((d,j)=>mask&&j===2?0:Math.exp(d))))
  const A=score.map((row,t)=>row.map((d,j)=>mask&&j===2?0:Math.exp(d)/den[t]))
  const out=A.map(row=>total(row.map((a,j)=>a*V[j])))
  function mat(k){
    const rows=k===0?raw.map(row=>row.map(()=>"·")):k===1?raw:score
    return txt(100,23,'Q　查询行',teal,18)+
     txt(335,23,'Kᵀ　键列',blue,18)+grid(Q.map(row=>row.map(x=>x===s?'√2':x)),38,50,60,38,a=>a===i)
     +txt(203,88,'×',muted,23)+grid([0,1].map(c=>K.map(row=>row[c])),245,50,60,38,(a,j)=>j===i)
     +arrow(240,137,240,167,teal)+grid(rows.map(row=>row.map(x=>n(x,3))),111,178,86,38,(a,j)=>a===i&&(k||j===i))
  }
  const lane=k=>cap(k===0?'逐项取指数':k===1?'每行独立归一化':'从三个值中取出各自的份额')+
   seq(3,j=>{
    const y=78+j*71,a=A[i][j],c=a===0?muted:j===i?teal:blue
    return txt(17,y,'K'+(j+1),ink,16,'start')+chip(92,y,82,mask&&j===2?'−∞':n(score[i][j]),c)
      +arrow(142,y,170,y,c)+box(181,y-18,136,36,pale)+box(181,y-18,136*(k?a:a*den[i]/Math.max(...A[i].map(z=>z*den[i]))),36,'#a2dacf')
      +txt(249,y,k===0?n(a*den[i]):n(a,5),ink,17)
      +txt(332,y,k===0?'':k===1?'× '+V[j]:'→ '+n(a*V[j],4),c,17,'start')
   })
  return [
   F('选择查询行',r`Q\in\mathbb R^{${Q.length}\times 2},\ K^\top\in\mathbb R^{2\times3}`,'下方每个待求格对应一对查询与键。选择行只改变观察的位置，查询与键的宽度必须相同。',mat(0),{'查询数':Q.length,'键数':3},false,'Q'),
   F('点积匹配',r`u_{ij}=\sum_{a=1}^{2}q_{ia}k_{ja}`,'对齐同一特征，相乘再求和。选中行的第 '+(i+1)+' 项等于 '+n(Q[i][0])+' × '+K[i][0]+' + '+n(Q[i][1])+' × '+K[i][1]+' ≈ '+n(raw[i][i])+'。',mat(1),{'第一项':raw[i][0],'第二项':raw[i][1]},false,'K^\\top'),
   F('调整分数尺度',scale?r`S=QK^\top/\sqrt{2}`:r`S=QK^\top`,scale?'若各乘积互不相关且方差均为 1，点积方差为 2。除以 √2 把方差调回 1。':'这里刻意去掉了缩放。观察分数差被放大后，softmax 怎样更偏向高分项。',mat(2),{'除数':scale?s:1,'第一项':score[i][0]},false,'S'),
   F('区分零分与屏蔽',r`e^0=1,\qquad e^{-\infty}=0`,mask?'第三个键虽然原始分数很高，应用掩码后分数为负无穷，指数变成零。':'零分的指数仍为 1，会占用一部分权重。切到原掩码例，观察第三项何时才真正消失。',lane(0),{'第三项指数':mask?0:1,'指数和':den[i]},true,'e^{s}'),
   F('按行分配权重',r`A_{ij}=\frac{e^{s_{ij}}}{\sum_l e^{s_{il}}}`,'同一查询下，各指数除以这一行的总和。只改第三个值，权重条不会改变，因为值没有参与匹配。',lane(1),{'权重和':total(A[i]),'第三项权重':A[i][2]},false,'A'),
   F('混合内容',r`o_{${i+1}}=\sum_j A_{${i+1}j}v_j\approx ${n(out[i],5)}`,mask?'第三项贡献为零。把第三个值由 100 改到 10,000，输出仍然不变。':'右侧三个贡献相加即为当前行的输出。两行权重分别求和为 1，因此输出都位于值的最小值与最大值之间。',lane(2),{...(mask?{'遮罩输出':out[0]}:{'首行输出':out[0],'次行输出':out[1]}),'第三项贡献':V[2]*A[i][2]},false,'o')
  ]
 }
}
