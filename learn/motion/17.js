import {mark} from './b-art.js'
import {F,P,n,txt,line,box,dot,arrow,ink,teal,red,blue,muted,pale} from './pen.js'

const T=String.raw, y=[4,6,11,15]
const total=r=>r.reduce((a,b)=>a+b*b,0)
const pair=a=>[a[0],a[0],a[1],a[1]]
const render=(pred,s,leaf,old)=>{
  const Y=m=>229-12*m, X=i=>94+i*101
  let g=txt(55,16,'分钟',muted,16)+dot(162,16,5,blue)+txt(194,16,'实际',blue,16)+
    line(264,16,294,16,teal,4)+txt(328,16,'预测',teal,16)
  for(const k of [0,5,10,15])g+=line(43,Y(k),465,Y(k),'#d4ddd8',1)+txt(24,Y(k),k,muted,16)
  for(let i=0;i<4;i++){
    const u=X(i),h=Y(pred[i])
    if(old)g+=line(u-31,Y(old[i]),u+31,Y(old[i]),muted,2,'5 4')
    if(s>0)g+=arrow(u,h,u,Y(y[i]),red,2)+txt(u+19,(h+Y(y[i]))/2-12,n(y[i]-pred[i],2),red,16,'start')
    g+=mark('prediction'+i,box(u-27,h-2,54,4,teal,'none',2))+mark('actual'+i,dot(u,Y(y[i]),6,blue,'white'))
  }
  if(s<2)g+=line(X(0)-28,Y(9),X(3)+28,Y(9),teal,3)
  else for(const j of [0,1]){
    const u=X(2*j)
    g+=mark('leaf'+j,box(u,hOf(j)-2,101,4,teal,'none',2))+box(u-37,238,176,34,pale)+
      txt(u+51,255,(j?'高负荷':'低负荷')+'　叶 '+n(leaf[j],3),ink,16)
  }
  function hOf(j){return Y(pred[j*2])}
  return g
}
export default {
  title:'一棵小树如何修正整组预测？',
  params:[P('eta','学习率 η',.5,0,1,.1,'',true)],
  frames(p,at){
    const start=pair([9,9]), first=y.map(a=>a-9),leaf=[-4,4]
    const frames=[
      F('水平起点',T`F_0=\frac{4+6+11+15}{4}=9`,'四单等待时间各不相同。只允许一个常数预测时，平方损失在样本均值处最小。',render(start,0),{'初值 / 分钟':9,'平方和 / 分钟²':total(first)},false,'F_0'),
      F('求负梯度',T`-\partial_F\tfrac12(y-F)^2=y-F`,'红色箭头从预测指向实际值。对半平方损失求负导数，得到每一单需要补偿的有向差值。',render(start,1),{'残差 / 分钟':first.join('，'),'平方和 / 分钟²':total(first)},false,'y-F'),
      F('拟合叶均值',T`h_L=\frac{-5-3}{2},\quad h_R=\frac{2+6}{2}`,'固定前两单与后两单分别属于低、高负荷。每片叶对组内残差做最小二乘拟合，得到一组共享的修正量。',render(start,2,leaf),{'低负荷叶 / 分钟':-4,'高负荷叶 / 分钟':4},false,'h_L')
    ]
    let pred=start
    for(let t=1;t<=4;t++){
      const eta=at(frames.length).eta,old=pred
      const r=y.map((a,i)=>a-old[i]),h=[(r[0]+r[1])/2,(r[2]+r[3])/2]
      pred=old.map((a,i)=>a+eta*h[i>>1])
      const sum=total(y.map((a,i)=>a-pred[i]))
      frames.push(F('第 '+t+' 轮修正',T`F_{${t}}=F_{${t-1}}+${n(eta)}\,h_{${t}}`,
        (t===1?'先乘学习率，再叠加到旧预测上。':t===4?'固定分组只能逼近组内均值 5 和 13，组内差异仍会留下至少 10 分钟²的残差平方和。':'重新计算残差与叶均值。灰色虚线标记上一轮预测。')+
        (eta===0?'本轮步长为零，预测不动。':`本轮两组分别调整 ${n(eta*h[0],4)} 与 ${n(eta*h[1],4)} 分钟。`),
        render(pred,3,h,old),{'学习率':eta,'低负荷 / 分钟':pred[0],'高负荷 / 分钟':pred[2],'平方和 / 分钟²':sum},t===1,T`\eta`))
    }
    return frames
  }
}
