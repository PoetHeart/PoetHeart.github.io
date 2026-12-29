import {F,O,n,txt,box,bars,grid,ink,teal,red,blue,gold,muted} from './pen.js'
import {seq,r,cap,strip,total} from './c-art.js'

// Iris sufficient statistics from the two 50-row groups used in labs/study.py.
const S=[[19.1434,9.0356,9.7634,3.2394],[9.0356,11.8658,4.6232,2.4746],[9.7634,4.6232,12.2978,3.8794],[3.2394,2.4746,3.8794,2.4604]]
const inverse=[[.1187161,-.0668666,-.0816158,.0396350],[-.0668666,.1452736,.0334101,-.1107529],[-.0816158,.0334101,.2193614,-.2720206],[.0396350,-.1107529,-.2720206,.8945506]]
const d=[.93,-.658,2.798,1.08],paper=[1,5.9037,-7.1299,-10.1036],cols=['萼长','萼宽','瓣长','瓣宽']
function solve(M){
 const r=M.map((v,i)=>[...v,d[i]])
 for(let i=0;i<4;i++){
   const pivot=r[i][i]
   r[i]=r[i].map(x=>x/pivot)
   for(let j=0;j<4;j++)if(i!==j){
     const f=r[j][i]
     r[j]=r[j].map((x,l)=>x-f*r[i][l])
   }
 }
 return r.map(row=>row[4])
}
export default {
 title:'判别方向相同，系数为何看起来不同？',
 params:[O('pool','中心化',0,[[0,'各组均值'],[1,'误用总均值']]),O('print','方向来源',0,[[0,'由数据解方程'],[1,'原文表 IV']]),O('sign','方向符号',1,[[1,'正向'],[-1,'反向']])],
 frames({pool,print,sign}){
  const M=S.map((row,i)=>row.map((x,j)=>x+pool*25*d[i]*d[j]))
  const raw=(print?inverse.map(row=>total(row.map((x,j)=>x*d[j]))):solve(M)).map(x=>x*sign)
  const coef=raw.map(x=>x/raw[0]),err=coef.map((x,i)=>Math.abs(x-paper[i])),gap=Math.max(...err)
  const detail=print?'这里单独采用论文表 IV 印刷的逆矩阵乘 d，不依赖前一步中心化选项。':pool?'误用总均值将组间散布加进了矩阵。此例增加的恰是 ddᵀ 的倍数，解缩放后仍可同向。':'以教材两组各 50 行的组内散布矩阵解方程，不必显式求逆。'
  const table=k=>cap(k?'统一首项后  ·  与原文系数比较':'组内散布检查  ·  单位 cm²')+
   (k?strip(['特征','原文','复算'],66,424,28,muted)+seq(4,i=>strip([cols[i],paper[i],n(coef[i],6)],111+i*43,424,28,j=>j===2?teal:null)):
   grid(M.map(row=>row.map(x=>n(x,4))),32,49,104,43,(i,j)=>i===0&&j===0)+cap(pool?'误用总均值  ·  含组间差异':'分别中心化  ·  只含组内差异',252,pool?red:teal))
  return [
   F('从两组均值出发',r`d=\mu_B-\mu_A`,'教材用 Iris 的 setosa 与 versicolor 各 50 行。依次取萼长、萼宽、瓣长、瓣宽，两类的均值差给出分离信号。',cap('B 组减 A 组  ·  厘米')+bars(d,cols,30,45,420,187),{'每类样本':50,'萼长差 / cm':d[0]},false,'d'),
   F('组内分别中心化',pool?r`S_{all}=S+25dd^\top`:r`S=A^\top A+B^\top B`,pool?'使用总均值会额外引入 25 × 0.93² = 21.6225 cm²。先检查一项就能定位差异。':'A 与 B 分别减去本组均值。各自的离均差乘积相加，得到对称的组内散布矩阵。这里没有除以自由度。',table(0),{'首项 / cm²':M[0][0],'多计 / cm²':M[0][0]-S[0][0]},false,'S'),
   F('固定尺度再优化',r`J(w)=\frac{(w^\top d)^2}{w^\top Sw}`,'当组内矩阵正定、均值差非零，分子和分母会同时随尺度的平方变化。固定分母为 1，选择正向最大化线性项，就能找出一条最优方向。',cap('等比例缩放不会改变 J')+seq(3,i=>{const y=75+i*72,z=i+1;return txt(44,y,'× '+z)+box(84,y-17,z*z*36,13,teal)+box(84,y+3,z*z*36,13,blue)+txt(441,y,z*z+' 倍',ink,16)}),{'方向':sign,'组内矩阵维数':4},false,'J'),
   F('求解到一个方向',r`d=2\lambda Sw\Rightarrow Sw_0=d`,'拉格朗日条件给出方向，取其中一个尺度令右端为 d。'+detail+' 反向时原平方比值不变。',cap('归一化前的系数  ·  两个方向都可用')+bars(raw.map(x=>x*1000),cols,26,43,428,161)+cap('图中系数放大 1,000 倍',251,muted),{'首系数':raw[0],'末系数':raw[3]},true,'w_0'),
   F('统一首项',r`\widetilde w_j=\frac{w_j}{w_1},\quad w_1\ne 0`,'首项非零时除以首项，消除整体尺度与符号差异。原文按四位小数报告，复算列保留更多位以便追查差异。',table(1),{'萼长':coef[0],'萼宽':coef[1],'瓣长':coef[2],'瓣宽':coef[3]},false,'\\widetilde w'),
   F('比较局部复算误差',r`\max_j|\widetilde w_j-w^{paper}_j|<0.0002`,(print?'用表 IV 的印刷值复算，四舍五入至四位小数可对齐原文。':pool?'误用总均值虽也通过系数比对，散布矩阵首项却不符。中间量检查不能省略。':'数据复算的最大绝对差低于本练习 0.0002 的容差。')+' 本例只核验论文指定数字，没有独立测试集。',cap('绝对差  ·  单位为 10⁻⁶')+bars(err.map(x=>x*1e6),cols,29,45,422,193,[teal,blue,gold,red],200),{'散布首项':M[0][0],'最大绝对差':gap,'容差':.0002},false,'\\max')
  ]
 }
}
