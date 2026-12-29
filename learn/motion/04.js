import {F,P,n,txt,line,dot,box,arrow,ink,teal,red,blue,muted,pale} from './pen.js'
const tex=String.raw
export default {
  title:'同一套预警规则，为何可信度会变？',
  params:[P('prior','迟到占比',10,0,100,1,'%'),P('tpr','真阳性率',90,0,100,5,'%'),P('fpr','误报率',10,0,100,5,'%')],
  frames({prior,tpr,fpr}){
    const D=10*prior,N=1000-D,T=D*tpr/100,B=N*fpr/100,A=T+B,s=A?100*T/A:'未定义'
    function fig(k){
      let out=txt(25,25,'1,000 单 · 期望计数',ink,17,'start',600)
      const bar=(x,y,w,c)=>box(x,y,w,38,c,'none',1)
      out+=bar(25,49,.43*D,blue)+bar(25+.43*D,49,.43*N,pale)
      if(k>=1)out+=bar(25,49,.43*T,teal)
      if(k>=2)out+=bar(25+.43*D,49,.43*B,red)
      for(let j=0;j<2;j++){
        const x=j?343:136,c=j?red:teal
        out+=txt(x,109,(j?'准时 ':'迟到 ')+n(j?N:D)+' 单',j?muted:blue,17)
        if(k>j)out+=arrow(x,125,x,151,c)+txt(x,171,(j?'误报 ':'真警 ')+n(j?B:T)+' 单',c,18)
      }
      if(k>=3){
        if(A)out+=bar(25,199,4.3*s,teal)+bar(25+4.3*s,199,430-4.3*s,red)
        out+=txt(240,258,A?(k===3?'报警合计 '+n(A)+' 单':'报警中迟到占 '+n(s,2)+'%'):'无报警，分母为 0',A?ink:red,18)
      }
      return out
    }
    return [
      F('先看基数',tex`P(D)=${prior}\%,\quad P(\bar D)=${100-prior}\%`,'以 1,000 单为基准，蓝色部分表示迟到。这里展示期望计数，允许小数。',fig(0),{'迟到 / 单':D,'准时 / 单':N},false,'D'),
      F('迟到且报警',tex`P(A\cap D)=P(A\mid D)P(D)`,'只在迟到单中筛选。真阳性率是已知迟到条件下触发报警的概率。绿色标出这部分。',fig(1),{'迟到 / 单':D,'真警 / 单':T},false,tex`A\cap D`),
      F('准时也报警',tex`P(A\cap\bar D)=P(A\mid\bar D)P(\bar D)`,'对准时单应用误报率。即使误报率很低，庞大的准时群体也可能产生许多误报。',fig(2),{'真警 / 单':T,'误报 / 单':B},false,tex`\bar D`),
      F('缩小分母',tex`P(A)=P(A\cap D)+P(A\cap\bar D)`,'现在只看报警单。下方长条重新归一化，分母从全部订单改为真警和误报的总数。',fig(3),{'总单数':1000,'报警 / 单':A},true,'P(A)'),
      F('反向判断',A?tex`P(D\mid A)=\frac{${n(T)}}{${n(A)}}\approx ${n(s,2)}\%`:tex`P(A)=0`,A?'绿色占比就是报警后迟到的概率。保持两项条件报警率不变，将迟到占比从 10% 降到 1%，观察误报占比如何改变。':'没有一张订单报警，条件概率的分母为零，应标为未定义。',fig(4),{'真警 / 单':T,'误报 / 单':B,'后验 / %':s},false,tex`P(D\mid A)`)
    ]
  }
}
