import {F,P,n,txt,line,box,dot,arrow,ink,teal,red,blue,gold,muted,pale} from './pen.js'
const tex=String.raw,scores=[.9,.7,.6,.4,.3,.1],labels=[1,0,1,1,0,0]
export default {
  title:'移动一次阈值，哪些订单会换格？',
  params:[P('t','报警阈值',.6,0,1,.05),P('fp','误报单价',10,0,80,5,'元'),P('fn','漏报单价',40,0,100,5,'元')],
  frames({t,fp:a,fn:b}){
    const X=v=>36+409*v
    const buckets=[[],[],[],[]]
    scores.forEach((s,i)=>buckets[(s>=t?0:2)+(labels[i]?0:1)].push(i))
    const [tp,fp,fn,tn]=buckets.map(g=>g.length),precision=tp+fp?tp/(tp+fp):'未定义',recall=tp/(tp+fn)
    const matrix={TP:tp,FP:fp,FN:fn,TN:tn}
    function fig(k){
      let out=txt(18,17,'● 迟到',teal,16,'start')+txt(100,17,'● 准时',blue,16,'start')+txt(462,17,k?'阈值 '+n(t):'验证集 · 6 单',ink,17,'end')
      out+=line(36,66,445,66,muted,1.5)
      if(k)out+=line(X(t),65,445,65,red,4)+line(X(t),48,X(t),80,red,2)
      if(k>=3){
        out+=txt(185,106,'真实迟到',teal,16)+txt(366,106,'真实准时',blue,16)
        out+=txt(46,154,'报警',ink,17)+txt(46,222,'未报',ink,17)
        buckets.forEach((group,j)=>{
          const x=97+180*(j%2),y=124+68*Math.floor(j/2),bad=j===1||j===2
          out+=box(x,y,173,60,bad?'#faebe3':pale)
          const name=['TP','FP','FN','TN'][j]+' '+group.length
          out+=txt(x+9,y+15,name,bad?red:teal,16,'start',650)
          if(k===5&&bad)out+=txt(x+160,y+15,(j===1?fp*a:fn*b)+' 元',red,16,'end')
        })
      }else{
        out+=txt(240,157,k===0?'分数越高，预测的迟到风险越大':k===1?'红色区间内的订单将报警':'等于阈值的分数也计入报警',ink,18)
        if(k)out+=txt(240,206,'报警 '+(tp+fp)+' 单，未报 '+(tn+fn)+' 单',red,18)
      }
      scores.forEach((s,i)=>{
        const g=buckets.findIndex(group=>group.includes(i)),offset=buckets[g].indexOf(i)
        const x=k>=3?136+180*(g%2)+offset*45:X(s),y=k>=3?166+68*Math.floor(g/2):66
        const circle=dot(x,y,k>=3?16:9,labels[i]?teal:blue,k&&s===t?red:'white')
        out+=circle.replace('<circle','<circle data-key="order'+i+'"')
        out+=txt(X(s),42,n(s),muted,15)
        if(k>=3)out+=txt(x,y,n(s),'white',15)
      })
      return out+(k===4?txt(240,267,'按报警行求精确率，按迟到列求召回率',muted,15):'')
    }
    return [
      F('排列订单',tex`(s_i,y_i),\quad y_i\in\{0,1\}`,'按风险分数从低到高排列六张模拟订单。颜色给出真实标签，预测时不能提前读取。',fig(0),{'真实迟到':3,'真实准时':3},false,'s_i'),
      F('应用阈值',tex`\hat y_i=\mathbf1\{s_i\ge ${n(t)}\}`,'红色区间对应报警决策。降低阈值会让更多订单进入报警区间，也可能引入新的误报。',fig(1),{'报警':tp+fp,'未报':fn+tn},false,tex`\hat y_i`),
      F('检查等号',tex`s_i=t\ \Rightarrow\ \hat y_i=1`,scores.includes(t)?'当前有一单分数恰好落在阈值上。红圈标出该单，它已经计入报警。':'当前没有订单恰好等于阈值。可试 0.6 或 0.4，观察边界订单。',fig(2),{'等于阈值':Number(scores.includes(t)),'报警':tp+fp},true,'t'),
      F('移入四格',tex`\begin{bmatrix}TP&FP\\ FN&TN\end{bmatrix}=\begin{bmatrix}${tp}&${fp}\\ ${fn}&${tn}\end{bmatrix}`,'按是否报警分行，再按真实状态分列。右上是误报，左下是漏报。拖动阈值，观察同一订单怎样在行之间移动。',fig(3),matrix,false,'FP'),
      F('两个分母',tex`P=\frac{TP}{TP+FP},\quad R=\frac{TP}{TP+FN}`,tp+fp?'精确率关心报警单中有多少真的迟到。召回率关心迟到单中有多少被发现。':'没有报警时，精确率的分母为零，必须标为未定义。本例仍有迟到单，召回率为零。',fig(4),{'精确率':precision,'召回率':recall},false,'TP'),
      F('计入错误代价',tex`C=${a}\times ${fp}+${b}\times ${fn}=${a*fp+b*fn}`,'两种判断错误分别乘上各自单价，正确判断成本设为零。比较这里的阈值只能说明这六单的差异。',fig(5),{'误报 / 单':fp,'漏报 / 单':fn,'总成本 / 元':a*fp+b*fn},false,'C')
    ]
  }
}
