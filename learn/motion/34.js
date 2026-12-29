import {F,O,n,txt,line,box,dot,ink,teal,blue,gold,muted,pale} from './pen.js'
import {seq,r,cap,strip} from './c-art.js'

const heads=[1,4,8,16,32],choices=heads.map(h=>[h,h+' 头'])
// Vaswani et al. (2017), Table 3. EN–DE development BLEU, baseline plus group A.
const scores=[24.9,25.5,25.8,25.8,25.4]
export default {
 title:'怎样从消融表读出有边界的结论？',
 params:[O('a','参照配置',1,choices),O('b','比较配置',8,choices)],
 frames({a,b}){
  const ia=heads.indexOf(a),ib=heads.indexOf(b),u=scores[ia],v=scores[ib],delta=+(v-u).toFixed(1)
  const color=j=>heads[j]===b?teal:heads[j]===a?blue:null
  const table=k=>cap('表 3  ·  英德开发集  ·  基准行与 A 组')+
    strip(['行','头数','每头宽','BLEU'],61,428,26,ink,30)+
    seq(5,j=>strip([j===2?'基准':'A',heads[j],k?512/heads[j]:'·',k>1?scores[j]:'·'],98+j*34,428,26,i=>i===0&&!color(j)?muted:color(j),29))
  const widths=seq(2,j=>{
    const h=[a,b][j],y=84+110*j,c=j?teal:blue
    return seq(h,i=>box(32+i*416/h,y,416/h-2,44,c,'none',3))+
     txt(240,y-19,h+' 头 × '+512/h+' 维 = 512 维',c,17)
  })
  const X=i=>64+i*88,Y=x=>218-140*(x-24.8)
  const chart=tie=>cap('开发集 BLEU  ·  局部刻度')+
    seq(3,i=>{const v=24.8+i*.5;return line(45,Y(v),450,Y(v),pale,2)+txt(21,Y(v),n(v),muted,14)})+
    seq(5,j=>{
      const x=X(j),y=Y(scores[j]),c=tie&&[2,3].includes(j)?gold:color(j)||muted
      return line(x,228,x,y,c,1.5,'3 4')+dot(x,y,7,c)+txt(x,y-18,scores[j],c,16)+txt(x,250,heads[j]+' 头',c,16)
    })+(tie?line(X(2),Y(25.8),X(3),Y(25.8),gold,3):'')
  return [
   F('锁定比较范围',r`D=512,\quad h\in\{1,4,8,16,32\}`,'阅读 Vaswani 等人 2017 年论文表 3。这里仅列英德开发集的 A 组与基准行，按头数重排。圆点表示尚未展开的列，未报告的配置不插值。',table(0),{'可比配置':5,'模型宽度':512},false,'D'),
   F('还原每头宽度',r`d_k=d_v=\frac{512}{h}`,'原表中未写明的设定沿用基准行。每头键宽和值宽同步变化，不能把这些行解读成每头宽度都相同。',table(1),{'参照头宽':512/a,'比较头宽':512/b},false,'d_k'),
   F('检查可比条件',r`3hDd_k+D^2=4\times512^2`,'两条长带总宽相同，但内部切分不同。无偏置时该注意力子层四个投影的权重数相等，分数矩阵的数量却随头数改变。',cap('两组配置具有相同的主干宽度')+widths,{'投影权重数':4*512**2,'每头宽度差':512/b-512/a},false,'h'),
   F('读出两行',r`\Delta=\mathrm{BLEU}_{${b}}-\mathrm{BLEU}_{${a}}`,a===b?'两次选择的是同一行，差必为零。可改变其中一项比较不同配置。':'蓝色为参照，绿色为比较配置。保留表中报告的一位小数，用比较行减参照行得到有方向的分差。',table(2),{'参照 BLEU':u,'比较 BLEU':v},false,'\\Delta'),
   F('观察持平与回落',r`B_8=B_{16}=25.8,\quad B_{32}=25.4`,'8 头和 16 头在报告精度下持平，32 头低了 0.4 个 BLEU 点。分数并未随头数一直上升。图中放大了纵轴，便于读差。',chart(true),{'8 头':scores[2],'16 头':scores[3],'32 头':scores[4]},true,'B_8'),
   F('限定结论',r`\Delta=${v}-${u}=${delta}`,'这是原论文在特定配置与评分方法下报告的观测差，单位为 BLEU 点。表内没有差值的跨种子区间，不能据此确定普遍最优的头数。',chart(false),{'参照 BLEU':u,'比较 BLEU':v,'差 / BLEU 点':delta},false,'\\Delta')
  ]
 }
}
