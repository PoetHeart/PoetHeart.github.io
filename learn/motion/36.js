import {F,P,n,txt,line,box,dot,arrow,ink,teal,red,blue,gold,muted} from './pen.js'
import {seq,r,cap,chip,trace} from './c-art.js'

export default {
 title:'复核学习率公式，能证明什么？',
 params:[P('step','优化器更新步数',4000,1,16000,1,'步'),P('warm','预热步数',4000,1000,8000,500,'步')],
 frames({step:s,warm:w}){
  const linear=(s,w)=>s/Math.sqrt(512*w**3),decay=s=>1/Math.sqrt(512*s),eta=(s,w)=>Math.min(linear(s,w),decay(s))
  const peak=eta(w,w),val=eta(s,w),original=eta(s,4000),c=w===4000?teal:gold
  const X=x=>44+395*x/16000,Y=y=>225-y*110000,limit=165/110000
  const graph=k=>cap(['先看预热直线','两段函数的较小值决定学习率','圆点为两条曲线的交点','竖线标出当前更新步','灰虚线为原文设置'][k])+
    line(44,225,440,225,ink,1)+line(44,53,44,225,ink,1)+seq(5,j=>txt(X(j*4000),247,j?j*4+'k':'1',muted,15))+
    txt(20,Y(.001),'10⁻³',muted,14)+line(44,Y(.001),440,Y(.001),muted,1,'3 5')+
    trace(x=>linear(x,w),1,Math.min(16000,limit*Math.sqrt(512*w**3)),X,Y,blue,2,'5 4')+
    (k>0?trace(decay,1/(512*limit**2),16000,X,Y,red,2,'5 4')+
     trace(x=>linear(x,w),1,w,X,Y,c,4)+trace(decay,w,16000,X,Y,c,4):'')+
    (k===4?trace(x=>linear(x,4000),1,4000,X,Y,muted,2,'4 5')+trace(decay,4000,16000,X,Y,muted,2,'4 5'):'')+
    (k>=2?dot(X(w),Y(peak),6,c,'white')+txt(Math.min(376,X(w)+55),Y(peak)-14,n(peak,7),c,16):'')+
    (k>=3?line(X(s),53,X(s),225,ink,1,'3 4')+dot(X(s),Y(val),7,ink,'white'):'')
  return [
   F('先区分数据用途',r`D=512,\quad h\in\{1,8\}`,'拟核对 Vaswani 等人表 3 的头数对照。英德训练对用于拟合，开发集复核分数，独立测试集封存。下方演示只计算学习率。',cap('复验设计  ·  未执行整组训练')+seq(3,i=>chip(128,80+i*72,172,['WMT 2014','newstest2013','newstest2014'][i],[teal,blue,muted][i])+arrow(224,80+i*72,284,80+i*72)+txt(305,80+i*72,['拟合参数','开发集评分','留作独立测试'][i],ink,17,'start')),{'宽度':512,'配置数':2},false,'D'),
   F('数参数更新',r`2\times3\times100000=600000`,'若为两种配置各安排三次配对训练，每次十万次更新，预算为六十万步。梯度累积时要按实际更新参数的次数计数。',cap('拟议 3 对训练  ·  每格 10,000 步')+seq(6,i=>txt(66,62+i*36,'组 '+(1+Math.floor(i/2))+' · '+(i%2?8:1)+' 头',ink,16)+seq(10,j=>box(133+32*j,50+i*36,29,24,i%2?blue:teal,'none',3))),{'每次更新数':100000,'计划更新数':600000},false,'s'),
   F('推导预热段',r`\eta_1(s)=\frac{s}{\sqrt{512\,w^3}}`,'更新步 s 从 1 起算，w 是预热步数。固定 w 时，蓝色虚线随 s 线性增加。拖动 w 观察斜率。纵轴上方超出显示范围的部分省略。',graph(0),{'预热步数':w,'预热候选':linear(s,w)},false,'w'),
   F('与衰减段取小',r`\eta(s)=\min\{\eta_1(s),(512s)^{-1/2}\}`,'红色虚线按步数平方根的倒数下降。沿原论文式 (3) 在每一步取较小值，实线就是实际采用的学习率。',graph(1),{'衰减候选':decay(s),'较小值':val},false,'\\eta'),
   F('找到峰值',r`s/w^{3/2}=s^{-1/2}\Rightarrow s=w`,'两式相等时得到 s 的三次方等于 w 的三次方。因步数为正，峰值位于预热结束处，大小为 1/√(512w)。',graph(2),{'峰值步数':w,'峰值学习率':peak},true,'s=w'),
   F('在指定步复核',s<=w?r`\frac{\eta(s)}{\eta(w)}=\frac{s}{w}`:r`\frac{\eta(s)}{\eta(w)}=\sqrt{\frac{w}{s}}`,'原设置预热 4,000 步。第 2,000 步和第 16,000 步都取峰值的一半。改变 w 得到假设调度，与原设置分开记录。',graph(3),{'更新步数':s,'当前学习率':val,'相对峰值':val/peak},false,'s'),
   F('明确复验边界',r`\eta(${s})\approx${n(val,9)}`,'这是学习率公式核算。复验开发集 BLEU 还需要训练日志、分词与评分配置、各次结果以及不确定性。这里没有重新训练翻译模型。',graph(4),{'原设置':original,'选定设置':val,'峰值':peak,'相对峰值':val/peak},false,'\\eta')
  ]
 }
}
