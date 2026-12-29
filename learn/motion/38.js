import {F,P,O,n,txt,box,dot,bars,arrow,ink,teal,red,blue,gold,muted} from './pen.js'
import {seq,r,cap,strip,list} from './c-art.js'

// Derived from labs/study.py, orders(), seed 519. Rows are [FP, FN] at 0.05…0.95.
// The validation policy never reads the held-out counts.
const tail=(size,fn)=>list(size,()=>[0,fn])
const validation=[
 [...list(4,()=>[397,0]),...tail(15,103)],
 [[397,0],[323,4],[227,14],[165,27],[112,43],[69,63],[32,81],[2,101],...tail(11,103)],
 [[338,2],[238,8],[163,13],[118,23],[87,33],[63,44],[41,57],[24,65],[14,68],[11,79],[5,81],[1,81],[1,87],[0,91],[0,98],[0,99],[0,102],[0,103],[0,103]]
]
const holdout=[
 [...list(4,()=>[378,0]),...tail(15,122)],
 [[378,0],[314,7],[224,30],[157,46],[103,60],[76,80],[36,101],[3,117],...tail(11,122)],
 [[315,4],[225,16],[165,23],[122,37],[96,46],[71,56],[53,72],[32,82],[18,89],[10,100],[5,105],[3,112],[0,117],[0,121],[0,121],...tail(4,122)]
]
function select(v,cost){
 const costs=v.map(([fp,fn])=>fp+cost*fn)
 return costs.indexOf(Math.min(...costs))
}
const names=['常数','仅距离','双特征']
export default {
 title:'选阈值之前，先把测试集封存',
 params:[O('model','预测模型',2,names.map((v,i)=>[i,v])),P('cost','每次漏报成本',5,1,10,1,'单位'),O('policy','改成本时',0,[[0,'沿用原阈值'],[1,'验证集重选']])],
 frames({model,cost:c,policy}){
  const trial=c!==5,tag=trial?'假设试算':'模拟原实验',note=trial?'试算使用相同模拟数据的分档计数。':'原实验固定误报 1、漏报 5 个成本单位。'
  const loss=([fp,fn])=>fp+c*fn
  const chosen=validation.map(v=>select(v,policy?c:5)),idx=chosen[model],cut=(idx+1)/20
  const v=validation[model],vc=v.map(loss),[vf,vn]=v[idx],best=select(v,c)
  const errors=holdout.map((table,j)=>table[chosen[j]]),[fp,fn]=errors[model],costs=errors.map(loss),savings=(costs[0]-costs[model])/500
  const split=k=>cap(tag+'  ·  沿时间顺序切分')+seq(3,i=>{
    const width=[245,87.5,87.5][i],x=[30,275,362.5][i],cx=x+width/2,c=i<=k?[teal,blue,gold][i]:muted
    return box(x,94,width-3,65,c)+txt(cx,125,[1400,500,500][i]+' 单','white',17)+txt(cx,72,['训练','验证','测试'][i],c)+txt(cx,186,i<=k?'延迟 '+[289,103,122][i]:'封存',c,16)
  })+arrow(31,228,448,228)
  const curve=k=>cap('验证成本  ·  '+names[model]+'  ·  '+tag)+
   seq(19,i=>{
    const h=131*vc[i]/Math.max(...vc),x=43+22*i,col=i===idx&&k?teal:i===best?blue:muted
    return box(x-7,196-h,14,h,col,'none',3)+([0,5,10,15,18].includes(i)?txt(x,215,(i+1)/20,muted,14):'')
   })+(k?dot(43+22*idx,181-131*vc[idx]/Math.max(...vc),6,teal):'')+
   cap(k?'锁定阈值 '+cut+'　·　成本 '+vc[idx]:'最低成本 '+vc[best]+'　·　同分选最小阈值',254,teal)
  const matrix=cap(tag+'  ·  测试集 500 单')+strip(['实际情况','报警','未报警'],72,420,30,muted)+
    strip(['延迟',122-fn,fn],126,420,30,j=>[ink,teal,red][j])+strip(['按时',fp,378-fp],181,420,30,j=>[ink,red,teal][j])+cap('红色两格产生决策成本',243,red)
  return [
   F('先把订单按时间划分',r`2400=1400+500+500`,'模拟订单按生成顺序分段，假定每段标签及时成熟。只在训练集拟合标准化和模型，预测特征均须在下单时已知。',split(0),{'生成种子':519,'训练单数':1400,'训练延迟':289},false,'N'),
   F('在验证集计算代价',r`C(t)=FP(t)+${c}\,FN(t)`,note+' 阈值从 0.05 到 0.95，每隔 0.05 一档。预测概率达到或超过阈值即报警。',split(1),{'验证单数':500,'验证延迟':103,'候选数':19},false,'C(t)'),
   F('比较十九个候选',r`t^*=\arg\min_{t\in G} C_{val}(t)`,'蓝色柱为当前成本下第一个最低点。若改成本后仍沿用原阈值，这个最低点可能与下一步锁定的阈值不同。',curve(0),{'当前最优阈值':(best+1)/20,'最低验证成本':vc[best]},false,'t^*'),
   F('锁定策略',r`C_{val}(${cut})=${vf}+${c}\times${vn}=${vc[idx]}`,note+(policy?'只用验证集重新选定阈值。':'沿用原实验选出的阈值，改变漏报成本不会改变误报或漏报数量。')+' 锁定后才打开测试集。',curve(1),{'锁定阈值':cut,'验证误报':vf,'验证漏报':vn,'验证成本':vc[idx]},true,'C_{val}'),
   F('只按锁定策略计分',r`C_{test}=${fp}+${c}\times${fn}=${costs[model]}`,'测试集有 122 单延迟，378 单按时。对照两个红格，按不同单价折算。多次查看试算后，不能再拿同一测试集做无偏的模型选择。',matrix,{'测试误报':fp,'测试漏报':fn,'测试成本':costs[model]},false,'C_{test}'),
   F('折算每单净节省',r`\frac{${costs[0]}-${costs[model]}}{500}=${n(savings,4)}`,tag+'。各模型分别按相同规则选定阈值，再与常数基线比较。负值意味着成本更高。这里只描述同一批模拟订单，无法推出真实部署收益。',cap(tag+'  ·  500 单总成本')+bars(costs,names,30,43,420,198,names.map((_,j)=>j===model?teal:muted)),{'阈值':cut,'基线成本':costs[0],'测试成本':costs[model],'每单节省':savings},false,'\\Delta C')
  ]
 }
}
