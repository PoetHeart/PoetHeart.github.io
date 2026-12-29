import {F,P,n,txt,line,box,dot,arrow,ink,teal,red,blue,gold,muted,pale} from './pen.js'

// The data have x̄=2. A vertical segment is the signed prediction error.
const x=[1,2,3], y=[4,5,9], tex=String.raw
const sum=a=>a.reduce((s,v)=>s+v,0)
export default {
  title:'为什么每张订单的误差要乘件数？',
  params:[P('a','起始斜率 a',2,1,3,.1,'分钟/件'),P('d','斜率变化 Δa',.1,-.5,.5,.1,'分钟/件')],
  frames({a,d}){
    const gradient=(a,b=1)=>x.map((v,i)=>b+a*v-y[i])
    const e=gradient(a), dx=x.map(v=>v*d), da=sum(e.map((v,i)=>v*x[i])), db=sum(e)
    const optimum=sum(x.map((v,i)=>(v-2)*(y[i]-6)))/sum(x.map(v=>(v-2)**2))
    const intercept=6-2*optimum, rss=sum(gradient(optimum,intercept).map(v=>v*v))
    const X=v=>38+89*v,Y=v=>237-16*v
    function fig(k){
      const slope=k>=6?optimum:k===2?a+d:a
      const items=[y,e,dx,e.map((v,i)=>v*x[i]),e,[3,6,14],gradient(optimum),gradient(optimum).map(v=>v*v)][k]
      const legend=['观测 y','误差 e','Δŷ / 分钟','e × x','误差 e','方程系数','最优误差','误差平方'][k]
      let out=txt(15,17,'分钟',muted,15,'start')+txt(357,264,'件数',muted,15)+box(346,36,126,193,pale)
      for(const tick of [0,3,6,9,12])out+=line(37,Y(tick),332,Y(tick),'#d6ded9',1)+txt(23,Y(tick),tick,muted,15)
      out+=line(37,36,37,237)+line(37,237,330,237)+txt(409,61,legend,ink,17,'middle',650)
      if(k===2||k>=6)out+=line(X(0),Y(1),X(3.2),Y(1+3.2*a),muted,2,'5 5')
      out+=line(X(0),Y(1),X(3.2),Y(1+3.2*slope),teal,3)
      x.forEach((v,i)=>{
        const cx=X(v),pred=1+v*slope, start=k===2?1+v*a:y[i],color=items[i]<0?red:blue
        out+=txt(cx,257,v,muted,16)+line(cx,236,cx,Y(y[i]),muted,1,'3 5')
        if(k>0){
          out+=line(cx,Y(start),cx,Y(pred),color,k===7?8:5)
          out+=dot(cx,Y(pred),5,teal,'white').replace('<circle','<circle data-key="pred'+i+'"')
        }
        out+=dot(cx,Y(y[i]),6,ink,'white').replace('<circle','<circle data-key="obs'+i+'"')
        out+=txt(357,104+43*i,k===5?['Σ1','Σx','Σx²'][i]:'单'+v,muted,15,'start')+txt(461,104+43*i,n(items[i],2),color,18,'end',650)
      })
      return out+txt(192,17,'ŷ = 1 + '+n(slope)+'x',teal,18)
    }
    return [
      F('预测三单',tex`\hat y_i=b+ax_i,\quad e_i=\hat y_i-y_i`,'黑点是实测用时，绿色直线是预测。先把截距固定为 1 分钟，斜率表示每多一件增加多少分钟。',fig(0),{'截距 / 分钟':1,'斜率 / 分钟每件':a},false,'a'),
      F('外层平方项',tex`L=\tfrac12\sum_i e_i^2,\quad \frac{\partial L}{\partial e_i}=e_i`,'误差按预测减实测定义。蓝色表示高估，红色表示低估。对单个误差求导时，平方下来的 2 与系数 1/2 相消。',fig(1),{'误差和 / 分钟':db,'半平方和 / 分钟²':sum(e.map(v=>v*v))/2},false,'e_i'),
      F('内层导数',tex`\Delta\hat y_i=x_i\Delta a,\quad \frac{\partial e_i}{\partial a}=x_i`,'虚线是原预测，实线沿截距转动。每单的实测值固定，误差的增量就等于预测的增量。第三单有三件，变化量是第一单的三倍。',fig(2),{'一件 / 分钟':dx[0],'两件 / 分钟':dx[1],'三件 / 分钟':dx[2]},true,'x_i'),
      F('沿斜率求和',tex`\frac{\partial L}{\partial a}=\sum_i e_i\cdot x_i=${n(da)}`,'回到起始直线。链式法则将外层误差与内层件数相乘。斜率由三单共享，所以三项贡献都要相加。',fig(3),{'斜率梯度':da,'斜率':a},false,'e_i x_i'),
      F('沿截距求和',tex`\frac{\partial e_i}{\partial b}=1,\quad \frac{\partial L}{\partial b}=\sum_i e_i=${n(db)}`,'截距每变动一分钟，三单预测都变动一分钟。因此对截距求导时，每项误差的系数都是 1。',fig(4),{'截距梯度':db,'斜率梯度':da},false,'b'),
      F('两个梯度置零',tex`\begin{aligned}3b+6a&=18\\6b+14a&=41\end{aligned}`,'现在允许截距和斜率一起变化。把误差代回两个梯度并令其为零。三单的件数和为 6，件数平方和为 14，加权用时和为 41。',fig(5),{'Σy':18,'Σxy':41},true,tex`X^\top X`),
      F('消去截距',tex`(14-12)a=41-36\Rightarrow a=2.5,\ b=1`,'第二式减第一式的两倍得到斜率，再代回第一式。此例的常数列和件数列线性无关，平方损失有唯一最小点。列不满秩时系数可能不唯一。',fig(6),{'最优斜率':optimum,'最优截距':intercept},false,'a'),
      F('检查最优解',tex`\sum_i e_i=\sum_i x_i e_i=0,\ \sum_i e_i^2=1.5`,'最优预测为 3.5、6、8.5 分钟。误差为 −0.5、1、−0.5 分钟。它们与两个特征列都正交，仍有不可消去的平方误差。',fig(7),{'截距 / 分钟':intercept,'斜率 / 分钟每件':optimum,'平方和 / 分钟²':rss,'半平方和 / 分钟²':rss/2},false,'e_i^2')
    ]
  }
}
