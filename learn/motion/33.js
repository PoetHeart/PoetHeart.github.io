import {F,P,O,n,txt,line,box,arrow,ink,teal,red,blue,gold,muted,pale} from './pen.js'
import {seq,r,cap,list,chip} from './c-art.js'

export default {
 title:'答对了，证据就一定充分吗？',
 params:[O('metric','计分规则',0,[[0,'总体正确'],[1,'命中后正确'],[2,'还需证据支持']]),P('id','追查题号',16,1,20,1),P('verified','假设引文通过数',10,0,12,1,'题')],
 frames({metric,id,verified}){
  const rows=list(20,i=>({hit:i<15,right:i<12||i===15,support:i<verified})),one=rows[id-1]
  const H=rows.filter(r=>r.hit).length,R=rows.filter(r=>r.right).length,J=rows.filter(r=>r.hit&&r.right).length
  const den=[20,H,20][metric],num=[R,J,verified][metric],label=['总体正确率','命中后的正确率','有引文支持的正确率'][metric]
  const board=k=>cap(['构造 20 道可回答的问题','按前 3 段命中与否分行','绿色答对，灰色答错，红色碰巧答对','实色计入分子，浅色只计入分母'][k])+
   seq(20,i=>{const a=rows[i],x=95+74*(i%5),y=68+49*Math.floor(i/5)
    const c=k===0?blue:k===1?(a.hit?teal:gold):k===2?(a.right?(a.hit?teal:red):muted):[a.right,a.right&&a.hit,a.support][metric]?teal:null
    return (i===id-1?box(x-34,y-23,68,46,'none',ink):'')+(c?chip(x,y,58,i+1,c,16,34):box(x-29,y-17,58,34,pale)+txt(x,y,metric===1&&!a.hit?'×':i+1))
   })+(k?txt(33,112,'命中',teal,16)+line(16,190,462,190,muted,1,'4 4')+txt(30,215,'未中',gold,16):'')+txt(240,259,'框选第 '+id+' 题',muted,16)
  return [
   F('按题配对记录',r`N=20,\quad k=3`,'教学数据中每题都有一个指定的证据段落。按同一题号保留检索结果、回答判定和引文核对记录。',board(0),{'总题数':20,'检索段数':3},false,'N'),
   F('计算命中率',r`P(H)=15/20=75\%`,'只检查前三段中有没有指定证据。命中不代表模型读懂了证据，更不能直接当作回答正确。',board(1),{'命中':H,'未命中':20-H,'命中率':H/20},false,'H'),
   F('拆开回答正误',r`P(C)=\frac{12+1}{20}=65\%`,'第 16 题未命中却答对，另外 3 题命中却答错。若只检查最终答案，会漏掉检索失效这一类问题。',board(2),{'命中且正确':J,'命中却错误':H-J,'未命中却正确':R-J,'未命中且错误':20-H-R+J},true,'C'),
   F('追到原始证据',r`S\subseteq C\cap H,\quad |S|\le12`,'本例要求指定段落命中、答案正确且引文支持主张。为展示逐题核查，假设前 '+verified+' 题通过引文检查。这是额外构造的结果。',cap('第 '+id+' 题  ·  示意核查路径')+seq(3,j=>{
     const valid=[one.hit,one.right,one.support][j],y=77+j*72
     return chip(109,y,152,['指定段落','回答与参考','引文与主张'][j],ink)+arrow(202,y,269,y,valid?teal:red)+chip(371,y,167,valid?['命中','一致','支持'][j]:['未命中','错误','未通过'][j],valid?teal:red)
   }),{'指定段落':one.hit?'命中':'未命中','回答':one.right?'正确':'错误','证据核查':one.support?'支持':'未通过'},false,'S'),
   F('按选定口径汇总',r`\frac{${num}}{${den}}=${n(num/den*100)}\%`,label+'的分母为 '+den+' 题。命中后的正确率只看检索成功的子集。要求证据支持时，本例上限为 12/20，实际通过数取决于核查。',board(3),{'命中率':H/20,'命中后正确率':J/H,'总体正确率':R/20,'当前口径':num/den},false,'N')
  ]
 }
}
