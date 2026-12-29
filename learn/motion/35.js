import {F,P,O,n,txt,line,box,dot,bars,arrow,ink,teal,red,blue,muted} from './pen.js'
import {seq,r,cap,strip,list,chip,total} from './c-art.js'

const mean=x=>total(x)/x.length
const quant=(sorted,q)=>{
 const f=(sorted.length-1)*q,l=Math.floor(f)
 return sorted[l]+(f-l)*(sorted[l+1]-sorted[l])
}
export default {
 title:'重抽时，到底应该带走哪些观测？',
 params:[O('unit','抽样单位',0,[[0,'整对订单'],[1,'客户簇']]),P('take','已抽单位数',4,1,4,1),P('index','有序样本编号',28,1,256,1)],
 frames({unit,take,index}){
  const a=[3,8,5,6],b=[2,9,3,6],D=unit?[[4],[-1,-1,-1]]:a.map((x,i)=>[x-b[i]])
  const N=D.length,M=N**N,d=D.flat(),mu=mean(d),t=Math.min(take,N),row=unit?(index-1)%M:index-1
  const picks=i=>list(N,j=>Math.floor(i/N**(N-j-1))%N),units=picks(row).slice(0,t)
  const draws=i=>picks(i).flatMap(j=>D[j]),partial=units.flatMap(j=>D[j])
  const sample=list(M,i=>mean(draws(i))).sort((x,y)=>x-y),lo=quant(sample,.025),hi=quant(sample,.975)
  const frequency=[...new Set(sample)].map(x=>[x,sample.filter(v=>v===x).length]),mx=Math.max(...frequency.map(m=>m[1]))
  const groups=cap('两位客户  ·  同色订单必须一起抽取')+strip(['甲','乙','乙','乙'],83,408,36,j=>j?blue:teal)+
    seq(4,j=>arrow(87+j*102,111,87+j*102,166,j?blue:teal))+strip(d,197,408,36,j=>j?blue:teal)+cap('正数表示 B 的误差更小',247,muted)
  const pair=cap('绝对误差  ·  同列为同一订单')+txt(31,75,'A')+txt(31,126,'B')+
    strip(a,75,388,56,blue)+strip(b,126,388,56,teal)+seq(4,j=>arrow(104+j*97,155,104+j*97,191))+strip(d,223,388,56,ink)
  const sampling=cap('有放回抽样  ·  第 '+(row+1)+' 种顺序')+
    seq(N,j=>{
      const x=240+(j-(N-1)/2)*106
      return chip(x,81,98,unit?['甲','乙'][j]:'订单 '+(j+1),j%2?blue:teal)
    })+units.map((v,j)=>arrow(240+(v-(N-1)/2)*106,109,240+(j-(N-1)/2)*106,172,v%2?blue:teal)).join('')+
    strip(list(N,j=>j<t?D[units[j]].join('，'):'待抽'),204,N*106,240-N*53,j=>j<t?units[j]%2?blue:teal:null)+cap('已抽取 '+t+' 个单位，共 '+partial.length+' 笔订单',254,muted)
  const chart=ci=>{
    const z=-1,Z=unit?4:2,x=u=>42+396*(u-z)/(Z-z)
    return cap('重抽均值的频数  ·  横轴为分钟')+line(18,206,462,206,muted,1)+line(x(0),50,x(0),208,red,2,'3 4')+
     frequency.map(([u,f],j)=>{
       const h=123*f/mx
       return box(x(u)-10,206-h,20,h,u===0?red:ci&&(u<lo||u>hi)?muted:teal,'none',2)+txt(x(u),193-h,f,ink,15)+
        (unit||j%2===0?txt(x(u),223,n(u),muted,15):'')
     }).join('')+
     (ci?line(x(lo),251,x(hi),251,blue,5)+dot(x(lo),251,6,blue)+dot(x(hi),251,6,blue):'')
  }
  return [
   F('确定重抽单位',unit?r`D_1=(4),\ D_2=(-1,-1,-1)`:r`d_i=|y_i-A_i|-|y_i-B_i|`,unit?'另一个模拟例中，客户甲有一单，乙有三单。假设客户之间独立，客户内订单可能相关，因此抽中客户要带走其全部订单。':'模拟四笔订单。假定订单独立同分布、两模型固定。将同一单的两个误差配成一对，保留两模型面对相同难度的关系。',unit?groups:pair,{'抽样单位数':N,'订单数':4},false,'d_i'),
   F('逐订单求差',r`\bar d=\frac{\sum_i d_i}{4}=${mu}`,unit?'按订单加权，平均改善 0.25 分钟。若先对每位客户取平均再让两位客户等权，会得到 1.5 分钟。下文一直按订单求平均。':'正值表示 B 误差较小。先配对再取均值保留了每一单改善或恶化的信息，不能分别打乱两组误差。',cap('各单误差差值  ·  分钟')+bars(d,['订单 1','订单 2','订单 3','订单 4'],29,50,422,185,[teal,blue,teal,muted]),{'订单均值 / 分钟':mu,...(unit?{'客户均值':mean(D.map(mean))}:{'标准误 / 分钟':Math.sqrt(total(d.map(x=>(x-mu)**2))/12)})},false,'\\bar d'),
   F('有放回地抽取',r`\bar d^*=\frac{\sum_{i\in I^*}d_i}{|I^*|}`,unit?'每轮抽两位客户，重复抽中仍保留整簇。客户样本最多取两次，编号每 4 项循环。抽中同一客户两次可得到 2 单或 6 单。':'移动“已抽单位数”逐次带走一对结果。编号按四进制枚举四次抽取，同一订单可以被抽到多次。图中显示已抽部分的均值。',sampling,{'抽取次数':t,'抽中订单':partial.length,'当前均值':mean(partial)},false,'I^*'),
   F('枚举所有顺序',r`${N}^{${N}}=${M}`,'每次独立等概率抽一个单位，共 '+M+' 种等概率有序结果。不同顺序可得到同一个均值，柱高为出现次数。红色标出零的位置。',chart(false),{'有序结果':M,'不同均值':frequency.length,'最高频数':mx},false,'N^N'),
   F('读取百分位区间',r`[q_{.025},q_{.975}]=[${n(lo,5)},${n(hi,5)}]`,'将所有重抽均值从小到大排序，分位点位于相邻项之间时采用线性插值。蓝线跨过零，样本很小，既不能认定 B 稳定改善，也不足以证明等效。',chart(true),{'均值 / 分钟':mu,'下限 / 分钟':lo,'上限 / 分钟':hi},true,'q'),
   F('回到研究问题',r`\bar d=${mu},\quad N_{unit}=${N}`,'抽样单位跟随独立性假设，统计量跟随研究目标。'+(unit?'只有两个客户簇，即使枚举完整也无法弥补独立样本太少。':'重抽整对能保留同单相关性。若同一客户重复下单，切换到客户簇观察另一种抽样设计。'),cap('蓝线为百分位区间，绿点为原均值')+line(40,141,440,141,muted,2)+line(40+400*(-lo)/(hi-lo),84,40+400*(-lo)/(hi-lo),189,red,2,'4 4')+line(40,141,440,141,blue,5)+dot(40+400*(mu-lo)/(hi-lo),141,10,teal,'white')+txt(40,172,n(lo))+txt(440,172,n(hi))+cap('均值 '+mu+' 分钟  ·  '+N+' 个独立单位',238),{'有序结果':M,'均值 / 分钟':mu,'2.5%':lo,'97.5%':hi},false,'\\bar d')
  ]
 }
}
