import {F,P,n,txt,line,box,dot,path,arrow,ink,teal,red,blue,muted,pale} from './pen.js'
const tex=String.raw
export default {
  title:'预测类别没变，损失为何变了？',
  params:[P('p','次单迟到概率',.4,0,1,.05)],
  frames({p}){
    const q=1-p,L=.8*q,h=L?-Math.log(L)/2:'无穷大'
    const truth=[.8,q]
    function fig(k){
      let out=txt(122,24,'首单 · 迟到',blue,17)+txt(358,24,'次单 · 准时',teal,17)
      ;[.8,p].forEach((v,j)=>{
        const x=24+236*j
        out+=box(x,47,196*v,44,blue,'none',1)+box(x+196*v,47,196*(1-v),44,teal,'none',1)
        out+=txt(x+98,115,'p = '+n(v),blue,17)
        if(k>=j+1)out+=arrow(x+196*(j?(1+v)/2:v/2),93,x+98,142,j?teal:blue)+txt(x+98,162,'取 '+n(truth[j]),j?teal:blue,19)
      })
      if(k>=3)out+=txt(240,162,'×',muted,21)
      if(k>=4&&L){
        const a=-Math.log(.8),b=-Math.log(q),scale=398/3.3
        out+=box(40,192,scale*a,33,blue,'none',1)+box(40+scale*a,192,scale*b,33,teal,'none',1)
        out+=txt(239,252,k===4?'负对数之和 '+n(a+b)+' nat':'每单平均 '+n(h)+' nat',ink,18)
      }else if(k>2)out+=txt(240,223,L?'联合似然 '+n(L):'观测事件概率为零',L?ink:red,18)
      else out+=txt(240,232,'蓝色为迟到概率，绿色为准时概率',muted,16)
      return out
    }
    return [
      F('预测两种结果',tex`P(Y=1)=p,\quad P(Y=0)=1-p`,'模型输出迟到概率，短条的两部分相加为 1。实测标签分别为迟到、准时。',fig(0),{'首单概率':.8,'次单概率':p},false,'p'),
      F('正例取 p',tex`y_1=1\Rightarrow P(y_1)=p_1=0.8`,'首单确实迟到，取模型分给迟到的概率。',fig(1),{'标签':1,'观测概率':.8},false,'p_1'),
      F('负例取补数',tex`y_2=0\Rightarrow P(y_2)=1-p_2=${n(q)}`,'次单准时。迟到概率越低，真实标签获得的概率越高。',fig(2),{'标签':0,'观测概率':q},true,'1-p_2'),
      F('相乘得到似然',tex`\mathcal L=p_1(1-p_2)=${n(L)}`,'给定输入后，假设两张订单的标签条件独立，才可这样相乘。',fig(3),{'似然':L,'样本数':2},false,tex`\mathcal L`),
      F('乘积化为和',L?tex`-\ln\mathcal L=-\ln p_1-\ln(1-p_2)`:tex`\lim_{x\to0^+}-\ln x=+\infty`,L?'取自然对数将连乘变为求和。加负号后，给真实事件的概率越小，损失越大。':'模型将已发生的结果视为不可能，负对数损失按极限为正无穷。',fig(4),{'总损失 / nat':L?2*h:h,'样本数':2},false,tex`\ln`),
      F('平均交叉熵',L?tex`H=-\tfrac12\ln ${n(L)}\approx ${n(h,4)}`:tex`H=+\infty`,'以 0.5 为分类阈值。将次单概率从 0.4 改成 0.1，分类相同，但模型对真实标签的信心增强，交叉熵降低。',fig(5),{'预测类别':p>=.5?'1, 1':'1, 0','联合似然':L,'平均损失 / nat':h},false,'H')
    ]
  }
}
