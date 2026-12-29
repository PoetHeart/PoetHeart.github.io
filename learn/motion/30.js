import {F,P,O,n,txt,line,box,bars,arrow,ink,teal,red,blue,gold,muted} from './pen.js'
import {seq,r,cap,strip,list,total} from './c-art.js'

export default {
 title:'为什么应先合并损失，再取指数？',
 params:[O('cut','分段长度',1,[[1,'1 + 2'],[2,'2 + 1']]),O('pad','填充处理',0,[[0,'忽略填充'],[1,'误计填充']]),P('p','首个目标概率',0.5,0.1,0.9,0.1)],
 frames({cut,pad,p}){
  const labels=['订单','已','发货','PAD'],pr=[p,.25,.25,.125],loss=pr.map(x=>-Math.log(x)),N=3+pad
  const s=total(loss.slice(0,N)),h=s/N,ppl=Math.exp(h),u=total(loss.slice(0,cut))/cut,v=total(loss.slice(cut,N))/(N-cut)
  const seg=[Math.exp(u),Math.exp(v)],naive=total(seg)/2
  const color=i=>i<cut?teal:i===3?(pad?red:null):blue
  const tokens=k=>cap('第 1 段　/　第 2 段　/　填充位')+
   strip(labels,64,416,32,color)+line(32+cut*104,38,32+cut*104,239,gold,2,'4 4')+
   seq(4,i=>arrow(84+104*i,91,84+104*i,121,color(i)||muted))+
   strip(pr,147,416,32,i=>i===3?red:muted)+
   (k===0?cap('每个格子只看真实目标的概率',223):strip(loss.map((x,i)=>i<N?n(x):'忽略'),213,416,32,color)+cap('−ln p　·　单位 nat',256))
  return [
   F('只取真实目标',r`p_t=P_\theta(x_t\mid x_{<t})`,'每一列是一个预测任务，从模型分布中读出真实词元的概率。分段只改变汇总方式，先保持三项概率固定。另加一个假设概率为 1/8 的填充位作对照。',tokens(0),{'真实词元':3,'填充位':1},false,'p_t'),
   F('按列转成损失',r`\ell_t=-\ln p_t`,'对数把联合概率的乘积变成损失之和。置信度越低，惩罚越大。填充位只为对齐形状，通常从计分中排除。',tokens(1),{'首项 / nat':loss[0],'次项 / nat':loss[1]},false,'\\ell_t'),
   F('累计有效损失',r`L=\sum_{t=1}^{${N}}\ell_t\approx${n(s,5)}`,'两段各自保留损失总和与实际计分数量。这样即使文本被分成不同长度的小批次，也能恢复同一个总和。',cap('每次加入一个计分位置')+bars(list(N,i=>total(loss.slice(0,i+1))),labels.slice(0,N),40,50,400,195,list(N,color)),{'计分数':N,'总损失 / nat':s},false,'L'),
   F('确定分母',r`H=\frac{${cut}H_1+${N-cut}H_2}{${N}}\approx${n(h,5)}`,pad?'当前故意把填充位也计入分母和分子，结果已经偏离三项真实目标。切回忽略填充再比较。':'按词元平均，较长段占的权重更大。改变切分边界时，分母始终是三个有效词元。',cap('各段在总损失中的权重')+box(40,86,400,53,blue)+box(40,86,400*cut/N,53,teal)+txt(40+200*cut/N,112,cut+'/'+N,'white',21)+txt(440-200*(N-cut)/N,112,(N-cut)+'/'+N,'white',21)+cap('段均值  '+n(u)+'    与    '+n(v)+'  nat',201),{'平均 / nat':h,'分母':N},true,'N'),
   F('最后再取指数',r`\mathrm{PPL}=e^H=(\prod_t p_t)^{-1/${N}}`,'困惑度是计分概率几何平均的倒数。直接平均各段困惑度同时改变了权重和运算顺序。只改分段边界可验证逐词汇总的不变性。',cap('两种汇总顺序')+bars([...seg,naive,ppl],['第 1 段','第 2 段','段值均分','逐词汇总'],24,44,432,197,[teal,blue,red,ink]),{'计分数':N,'平均 / nat':h,'困惑度':ppl,'直接平均':naive},false,'\\mathrm{PPL}')
  ]
 }
}
