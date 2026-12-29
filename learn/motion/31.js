import {F,P,O,n,txt,line,box,bars,arrow,ink,teal,red,blue,muted,pale} from './pen.js'
import {seq,r,cap,strip,chip,total} from './c-art.js'

export default {
 title:'选出一个词元后，哪些计算能沿用？',
 params:[P('p','top-p 门槛',0.75,0.05,1,0.05),O('old','历史前缀',0,[[0,'原前缀'],[1,'改第二项']]),O('v','新词元的值',5,[[5,'5'],[9,'9']])],
 frames({p,old,v}){
  const probs=[.5,.3,.2],acc=[.5,.8,1],k=acc.findIndex(x=>x>=p-1e-12)+1,kept=probs.map((x,i)=>i<k?x/acc[k-1]:0)
  const tree=a=>cap(a?'筛选并重归一化':'按概率由高到低排列')+chip(80,141,110,'当前前缀',ink)+
   seq(3,j=>{const y=66+78*j,c=!a||j<k?teal:muted
    return arrow(143,141,257,y,c,2,a&&j>=k?'4 4':'')+chip(297,y,60,'ABC'[j],c)+txt(394,y,a?(j<k?n(kept[j],4):'移除'):probs[j],c,18)
   })
  const K=[1,old?1:0,1],V=[2,old?3:8,v],E=K.map(x=>Math.exp(x)),weights=E.map(x=>x/total(E))
  const all=K.map((q,i)=>{
   const ex=K.map((x,j)=>j>i?0:Math.exp(q*x))
   return total(ex.map((x,j)=>x*V[j]))/total(ex)
  })
  const cached=total(weights.map((x,i)=>x*V[i]))
  const cache=stage=>cap('单头  ·  新查询与新键均为 1')+
   seq(2,i=>txt(19,60+118*i,i?'增量追加':'全量计算',ink,17,'start',600)+
    seq(3,j=>{
     const c=i&&j<2?old&&j===1?red:blue:teal,x=148+115*j,y=85+115*i
     if(i&&j===2&&!stage)return box(x-53,y-33,106,66,pale)+txt(x,y,'待追加',muted)
     return chip(x,y-18,106,'K   '+K[j],c,16,31)+chip(x,y+18,106,'V   '+V[j],c,16,31)
    }))+cap(old?'蓝色复用，红色重建，绿色新算':'蓝色复用，绿色新算',259,muted)
  return [
   F('排列候选',r`p_A=0.5,\ p_B=0.3,\ p_C=0.2`,'解码时，模型给出下一个词元的条件分布。先按概率降序排列，再计算累计质量。',tree(0),{'候选数':3,'概率和':total(probs)},false,'p_i'),
   F('取最短前缀',r`k=\min\{j:\sum_{i=1}^j p_i\ge ${p}\}`,'累计质量第一次达到门槛时停止。恰好等于门槛已经足够，无须多取一项。',cap('累计概率与门槛')+bars(acc,['A','A + B','A + B + C'],28,43,424,203,[0,1,2].map(i=>i===k-1?teal:muted),1)+line(28,224-159*p,452,224-159*p,red,2,'5 5'),{'保留数':k,'保留质量':acc[k-1]},false,'k'),
   F('重新分配概率',r`p'_i=\frac{p_i}{\sum_{j=1}^k p_j}\quad(i\le k)`,'保留者的相对概率不变，移除项概率归零。接下来单独固定同一个新词元，比较计算方式，避免抽样差异混入。',tree(1),{'A':kept[0],'B':kept[1],'C':kept[2]},false,"p'_i"),
   F('检查可复用前缀',r`K_{1:2},V_{1:2}\to K_{1:3},V_{1:3}`,old?'修改第二个历史词元后，旧缓存从该位置起失效。图中用另一组假设键值模拟重建，只复用第一项。':'因果注意力下，旧位置不读取新词元。若模型、位置编号及前缀相同，先前算好的键和值可继续使用。',cache(0),{'复用位置':2-old,'需重建':old},true,'K,V'),
   F('追加一个键值对',r`s_3=q_3 K^\top=(1,${K[1]},1)`,'单头宽度为 1，无需额外缩放。只算最后一个查询的点积，仍需读取全部可见键。图示的键值由独立算例给定。',cache(1),{'新键':1,'新值':v,'本行点积数':3},false,'q_3'),
   F('对齐最后一行',r`o_3=\frac{${2+v}e+${V[1]}e^{${K[1]}}}{2e+e^{${K[1]}}}`,'全量路径重新计算各行，缓存路径直接拼接历史。两者末位应一致。缓存省去部分重复计算，同时需要存储不断增长的历史。',cap('全量路径的三行输出')+strip(all.map(x=>n(x,5)),80,414,33,i=>i===2?teal:muted)+arrow(378,110,378,165,teal)+chip(378,197,132,n(cached,5),teal)+txt(235,197,'缓存路径的末行',ink,17,'end'),{'全量末位':all[2],'缓存末位':cached,'绝对差':Math.abs(all[2]-cached)},false,'o_3')
  ]
 }
}
