import {F,P,O,n,txt,line,dot,bars,arrow,ink,teal,blue,gold,muted} from './pen.js'
import {seq,r,cap,chip,trace} from './c-art.js'

export default {
 title:'相同提示下，一对回答如何形成损失？',
 params:[O('swap','偏好顺序',0,[[0,'A 优于 B'],[1,'B 优于 A']]),P('beta','偏好强度 β',1,.1,2,.1),P('a','策略给 A 的概率',.4,.05,.8,.05)],
 frames({swap,beta,a}){
  const names=swap?['B','A']:['A','B'],policy=swap?[.1,a]:[a,.1],ref=[.2,.2],ratio=policy.map((p,i)=>p/ref[i]),scores=ratio.map(x=>Math.log(x))
  const gap=scores[0]-scores[1],x=beta*gap,sig=z=>1/(1+Math.exp(-z)),p=sig(x),loss=-Math.log(p)
  const pair=k=>cap(['给定提示，按示范学习','同一提示下比较两个回答','相对参考策略的变化'][k])+
   chip(240,74,152,'相同提示 x',ink)+
   seq(2,j=>{const c=j?blue:teal,sx=136+208*j
    return arrow(240,96,sx,131,c)+chip(sx,155,159,'回答 '+names[j]+(j?'  ·  次选':'  ·  偏好'),c)+
     (k===0?(j?'':txt(sx,217,'拟合此示范',teal)):
     k===1?txt(sx,203,'训练策略   '+n(policy[j]),c)+txt(sx,240,'冻结参考   0.2',muted):
     txt(sx,203,n(policy[j])+' ÷ 0.2',c)+txt(sx,240,'比值   '+n(ratio[j]),ink))
   })
  const X=v=>240+41*v,Y=v=>234-172*v
  return [
   F('拟合一个示范',r`L_{SFT}=-\sum_t\ln\pi_\theta(y_t\mid x,y_{<t})`,'监督微调把目标回答逐词作为训练信号。这里只用偏好回答示意。下两项数值例使用完整回答的条件概率。',pair(0),{'示范':names[0],'次选':names[1]},false,'\\pi_\\theta'),
   F('构成偏好对',r`(x,y_w,y_l)`,'w 表示偏好回答，l 表示另一个回答。两者之外还可以有许多回答，所以给定的两个概率之和可以小于 1。',pair(1),{'偏好项概率':policy[0],'次选项概率':policy[1]},false,'y_w'),
   F('扣除参考策略',r`s(y)=\ln\pi_\theta(y\mid x)-\ln\pi_{ref}(y\mid x)`,'冻结参考策略作为起点。对数相减等价于先除再取对数，衡量训练策略相对于起点增加或减少了多少。',pair(2),{'偏好项比值':ratio[0],'次选项比值':ratio[1]},true,'s(y)'),
   F('取相对差',r`\Delta=s(y_w)-s(y_l)\approx${n(gap,5)}`,'交换偏好顺序，两项互换，差的符号反转。接着将差乘以正数 β，改变进入 sigmoid 的尺度。',cap('对数概率比  ·  单位 nat')+bars([...scores,gap],['偏好项','次选项','两者之差'],39,46,402,194,[teal,blue,gold]),{'差':gap,'β × 差':x},false,'\\Delta'),
   F('映射为相对偏好',r`P=\sigma(\beta\Delta)=\frac{1}{1+e^{-\beta\Delta}}`,'两项相对变化相同，曲线读数为 0.5。交换偏好顺序时，新概率与旧概率之和为 1。',cap('横轴 βΔ　·　纵轴 P')+line(35,Y(.5),445,Y(.5),muted,1,'4 4')+line(X(0),54,X(0),235,muted,1)+trace(sig,-5,5,X,Y)+line(X(x),235,X(x),Y(p),blue,2,'4 4')+dot(X(x),Y(p),7,blue,'white')+txt(X(x),253,n(x),blue),{'相对偏好':p,'相反偏好':1-p},false,'P'),
   F('计算 DPO 损失',r`L_{DPO}=-\ln P\approx ${n(loss,5)}`,'当前偏好对获得的相对概率越大，负对数损失越小。此量仅描述这对回答，不能直接当作真实人群的满意度或模型整体胜率。',cap('两种偏好顺序的损失  ·  nat')+bars([loss,-Math.log1p(-p)],['当前顺序','顺序交换'],35,49,410,191,[teal,blue]),{'对数比之差':gap,'偏好概率':p,'损失 / nat':loss},false,'L_{DPO}')
  ]
 }
}
