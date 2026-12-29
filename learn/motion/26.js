import {F,O,arrow,teal,blue,gold} from './pen.js'
import {r,cap,strip,chip,total} from './c-art.js'

export default {
 title:'合并一次，邻接关系就变了',
 params:[O('short','教学语料',0,[[0,'六条短语'],[1,'两句简例']]),O('split','新串',0,[[0,'订单号单号'],[1,'订单取消']])],
 frames({short,split}){
  const first=(short?['订单延迟','订单取消']:['订单','订单','订单','订单号','订单号','单号']).map(s=>[...s])
  const merge=(rows,a,b)=>rows.map(row=>{const y=[];for(let i=0;i<row.length;i++)y.push(row[i]===a&&row[i+1]===b?a+row[++i]:row[i]);return y})
  const count=(rows,a,b)=>total(rows.map(row=>row.filter((v,i)=>v===a&&row[i+1]===b).length))
  const next=rows=>merge(rows,'订','单'),finish=rows=>short?rows:merge(rows,'订单','号')
  const second=next(first),third=finish(second),firstN=first.flat().length,secondN=second.flat().length,finalN=third.flat().length
  const sample=[split?'订单取消':'订单号单号'].map(x=>[...x]),newRow=finish(next(sample))[0]
  const tokens=(row,y,nth=0)=>row.map((t,j)=>chip(78+94*j,y,86,t,(nth===1&&j<2&&row[0]==='订')||(nth===2&&row[0]==='订单'&&row[1]==='号')?gold:t.length>1?teal:blue,17,32)).join('')
  const corpus=(rows,k)=>cap('独立序列  ·  '+rows.flat().length+' 个词元')+rows.map((row,i)=>tokens(row,short?96+85*i:55+37*i,k)).join('')
  return [
   F('划定计数边界',r`N=\sum_s |s|=${firstN}`,'从字符开始，每一行单独计数。不能把前一句末字和下一句首字组成候选。',corpus(first),{'短语':first.length,'词元':firstN},false,'N'),
   F('找最常见的相邻对',r`c(a,b)=\sum_{s,t}1[s_t=a,s_{t+1}=b]`,'金色标出同一句内的“订”和“单”。每处合并将两个词元换成一个，总长度减一。',corpus(first,1),{'订 + 单':count(first,'订','单'),'单 + 号':count(first,'单','号')},false,'c'),
   F('替换并重数',r`N_1=${firstN}-${firstN-secondN}=${secondN}`,short?'两句都有了相同的首词元。简例只学习这条规则，冻结词表。':'旧的“单 + 号”只剩一次。现在金色的“订单 + 号”出现两次，应该优先合并。沿用旧计数会选错。',corpus(second,short?0:2),{'剩余词元':secondN,'单 + 号':count(second,'单','号'),'订单 + 号':count(second,'订单','号')},true,'N_1'),
   F('冻结合并顺序',r`N_{final}=${finalN}`,short?'只用一轮规则，后两个字仍各自占一格。':'第二轮将两个“订单 + 号”合并。应用到新句时依旧遵守先后顺序，不重新学习规则。',corpus(third),{'规则数':short?1:2,'剩余词元':finalN},false,'N'),
   F('应用于新串',r`\operatorname{len}(s')=${newRow.length}`,'为便于观察，假设新句中的单字均在基础字表里。分词粒度由学到的合并规则决定。',cap('按训练时的先后顺序合并')+tokens(sample[0],69)+arrow(240,97,240,123)+tokens(next(sample)[0],149)+arrow(240,177,240,205)+tokens(newRow,235),{'新串词元':newRow.length,'结果':newRow.join(' · ')},false,'s'),
   F('编号映射到向量',r`E[2,:]=(0.4,-0.1)`,'两句简例中，“订单”共用编号 2，查到同一个嵌入向量。编号只指定行，后续上下文仍可使两个位置的表示不同。',cap('示例嵌入表  ·  编号从 0 开始')+chip(108,77,146,'订单  ·  延迟',teal)+chip(372,77,146,'订单  ·  取消',teal)+arrow(108,104,194,151)+arrow(372,104,286,151)+chip(240,172,106,'ID   2',blue)+arrow(240,198,240,218)+strip([0.4,'−0.1'],242,198,141),{'初始':firstN,'一轮后':secondN,'冻结后':finalN,'向量':'(0.4, −0.1)'},false,'E')
  ]
 }
}
