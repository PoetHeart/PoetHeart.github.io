import {F,P,O,n,txt,line,dot,path,arrow,box,ink,teal,red,blue,muted,pale} from './pen.js'
const tex=String.raw
export default {
  title:'一阶预测漏掉了多少变化？',
  params:[P('d','增量 Δw',.1,-.3,.6,.05),O('order','显示近似',2,[[1,'一阶'],[2,'二阶']])],
  frames({d,order}){
    const first=-6*d,extra=4.5*d*d,exact=(3*(1+d)-5)**2/2-2,estimate=first+(order===2?extra:0)
    const X=t=>154+t*350,Y=l=>204-31*l,curve=t=>2-6*t+4.5*t*t
    function fig(k){
      let out=''
      for(let i=0;i<3;i++){
        const x=25+i*162,on=k===0||k>=3||k===2&&i<=1||k===1&&i>=1
        out+=box(x,10,106,38,on?teal:pale)+txt(x+53,29,['w = 1','z = 3','L = 2'][i],on?'white':ink,17)
        if(i<2)out+=arrow(x+110,29,x+151,29,muted)
      }
      out+=line(25,Y(0),443,Y(0))+txt(454,Y(0),'w')
      out+=path(Array.from({length:101},(_,i)=>{const t=-.3+i*.01;return (i?'L':'M')+X(t)+' '+Y(curve(t))}).join(' '),blue,3)
      out+=dot(X(0),Y(2),5,blue)+txt(X(0),Y(0)+17,1,muted)
      if(k>=2)out+=line(X(-.3),Y(3.8),X(.65),Y(-1.9),red,2,'6 5')
      if(k>=3){
        const x=X(d),u=Y(2+first),v=Y(2+exact)
        out+=dot(x,u,5,red)+line(x,u,x,v,teal,4)+dot(x,v,5,blue,'white')
        out+=txt(448,86,'切线估计 '+n(first),red,16,'end')
        out+=txt(448,111,k===3?'观察两点间距':'曲率补偿 '+n(extra,5),teal,16,'end')
        if(k===5)out+=dot(x,Y(2+estimate),9,'none',ink)
      }
      return out+txt(19,262,'蓝线　损失',blue,16,'start')+(k>=2?txt(256,262,'红线　切线',red,16,'start'):'')
    }
    return [
      F('前向计算',tex`z=3w,\quad L=\tfrac12(z-5)^2`,'从权重 1 出发，经过中间变量 z 得到损失。这里所有量都无量纲。',fig(0),{w:1,z:3,L:2},false,'z'),
      F('外层变化率',tex`\frac{dL}{dz}=z-5=-2`,'只观察 z 对损失的影响。在当前点略微增大 z 会减小损失。',fig(1),{'外层导数':-2,'中间值':3},false,'z-5'),
      F('连乘局部导数',tex`L'(1)=\frac{dL}{dz}\frac{dz}{dw}=(-2)\cdot3=-6`,'权重变化会被中间层放大三倍。两段变化率相乘，得到红色切线的斜率。',fig(2),{'内层导数':3,'切线斜率':-6},false,"L'(1)"),
      F('沿切线估计',tex`\Delta L_1=-6\Delta w=${n(first)}`,'切线只反映起点的变化率。放大增量，观察切线估计与蓝色曲线之间的间隙。增量为零时两点重合。',fig(3),{'线性估计':first,'实际变化':exact},true,tex`\Delta w`),
      F('补回曲率',tex`L''=9,\quad \Delta L_2=\Delta L_1+\tfrac92(\Delta w)^2`,'再次求导得到曲率 9。曲率补偿正比于增量的平方，所以步长减半时，这项只剩四分之一。',fig(4),{'一阶变化':first,'二阶补偿':extra,'合计':first+extra},false,"L''"),
      F('直接代入核验',tex`\Delta L=\tfrac12(3\cdot${n(1+d)}-5)^2-2`,'空心圈标出所选近似。当前使用'+(order===1?'一阶近似，误差来自曲率项。':'二阶近似，结果精确吻合，因为本例是二次函数。一般非二次函数可能还有高阶余项。'),fig(5),{'所选估计':estimate,'实际变化':exact,'相差':order===1?extra:0},false,'L')
    ]
  }
}
