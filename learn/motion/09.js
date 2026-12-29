import {F,P,O,n,txt,line,box,dot,path,arrow,ink,teal,red,blue,muted,pale} from './pen.js'
const tex=String.raw,sig=z=>1/(1+Math.exp(-z))
export default {
  title:'从一次二元判断反推两个梯度',
  params:[O('y','实际标签 y',1,[[1,'迟到 · 1'],[0,'准时 · 0']]),P('eta','学习率 η',.2,0,1,.05)],
  frames({y,eta}){
    const g=.5-y,dw=2*g,w=-eta*dw,b=-eta*g,z=2*w+b,p=sig(z),loss=Math.log1p(Math.exp(z))-y*z
    const X=t=>176+t*44,Y=t=>227-t*166
    function fig(i){
      const val=i>=5?p:.5,x=i>=5?z:0
      let out=txt(23,23,'概率 p',ink,16,'start')+txt(176,23,'Sigmoid',teal,17)
      out+=line(43,Y(0),314,Y(0))+line(176,53,176,235,muted,1.5)
      for(const v of [0,.5,1])out+=txt(21,Y(v),v,muted,15)+line(43,Y(v),313,Y(v),muted,1,'3 5')
      for(const v of [-3,0,3])out+=txt(X(v),247,v,muted,15)
      out+=txt(326,227,'z')+path(Array.from({length:81},(_,j)=>{const t=j*.075-3;return (j?' L':'M')+X(t)+' '+Y(sig(t))}).join(''),teal,3)
      if(i>=1)out+=line(50,Y(y),307,Y(y),red,2,'6 4')+line(X(x),Y(y),X(x),Y(val),red,3)
      if(i>=2&&i<5)out+=line(X(-1.3),Y(.175),X(1.3),Y(.825),blue,2)
      out+=dot(X(x),Y(val),7,teal,'white').replace('<circle','<circle data-key="prob"')
      const rows=[
        [['输入 x',2],['分数 z',0],['预测 p',.5]],
        [['标签 y',y],['预测 p',.5],['差值',g]],
        [['外层',4*g],['内层',.25],['乘积',g]],
        [['分数梯度',g],['乘 x',2],['权重梯度',dw]],
        [['权重 w',w],['偏置 b',b],['学习率',eta]],
        [['新分数',z],['新概率',p],['新损失',loss]]
      ][i]
      out+=box(345,30,124,220,pale)
      rows.forEach(([label,num],j)=>out+=txt(407,54+j*70,label,muted,16)+txt(407,81+j*70,n(num,4),ink,19,'middle',650))
      return out
    }
    return [
      F('线性分数到概率',tex`z=2w+b=0,\quad p=\frac{1}{1+e^{-z}}=\tfrac12`,'输入为标准化负荷 2。初始权重和偏置都为零，点落在 S 形曲线的中心。',fig(0),{'预测概率':.5,'标签':y,'损失 / nat':Math.log(2)},false,'p'),
      F('交叉熵对概率求导',tex`\frac{d\ell}{dp}=-\frac{y}{p}+\frac{1-y}{1-p}`,'红线标出真实标签。对正例和负例的负对数分别求导，负例还要乘上内层导数 −1。',fig(1),{'概率梯度':4*g,'预测减标签':g},false,'y'),
      F('约掉公因子',tex`\frac{d\ell}{dz}=\frac{p-y}{p(1-p)}\,p(1-p)=p-y`,'蓝线表示 sigmoid 在原点的切线，斜率为 p(1−p)。有限分数下概率严格在 0 与 1 之间，公因子可以约掉。',fig(2),{'内层导数':.25,'分数梯度':g},true,'p(1-p)'),
      F('梯度分流',tex`\partial_w\ell=(p-y)x,\quad\partial_b\ell=p-y`,'同一分数依赖两个参数。对权重求导要乘输入 2，对偏置求导只乘 1。',fig(3),{'权重梯度':dw,'偏置梯度':g},false,'x'),
      F('同步更新',tex`w'=-\eta(${n(dw)}) ,\quad b'=-\eta(${n(g)})`,'两个参数使用同一步的旧概率来计算梯度，再同时更新。右侧列出新的权重和偏置，左侧保留旧点供对照。',fig(4),{'新权重':w,'新偏置':b},false,tex`\eta`),
      F('重算对数损失',tex`z'=${n(z)},\quad\ell'=\ln(1+e^{z'})-yz'`,'将两个新参数代回线性分数，再求概率与损失。切换标签，观察更新方向反转。单个样本的改善不足以证明泛化能力。',fig(5),{'权重':w,'偏置':b,'预测概率':p,'损失 / nat':loss},false,"z'")
    ]
  }
}
