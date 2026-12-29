import {mark} from './b-art.js'
import {F,P,O,n,txt,line,box,dot,arrow,ink,teal,red,blue,muted,pale} from './pen.js'

const T=String.raw
const q=Math.sqrt(3)/2, cloud=[[1.5,1.5],[-1.5,-1.5],[q,-q],[-q,q]]
const X=x=>141+34*x,Y=y=>140-34*y
function view(s,theta,dimensions){
  const a=Math.cos(theta),b=Math.sin(theta),v=2+2*a*b
  let g=line(15,140,267,140,'#bfcbc6',1)+line(141,13,141,267,'#bfcbc6',1)
  if(s>0){
    g+=line(X(-3.5*a),Y(-3.5*b),141,140,teal,2)+arrow(141,140,X(3.5*a),Y(3.5*b),teal,3)
    if(dimensions===2)g+=line(X(3*b),Y(-3*a),X(-3*b),Y(3*a),blue,2,'5 5')
  }
  for(const [x,y] of cloud){
    const z=a*x+b*y
    if(s>0&&s<3)g+=line(X(x),Y(y),X(z*a),Y(z*b),blue,1,'4 3')+mark('project'+x,dot(X(z*a),Y(z*b),4,blue))
    g+=mark('training'+x,dot(X(x),Y(y),6,ink,'white'))
  }
  if(s>2){
    const z=3*a+b,u=dimensions===1?a*z:3,w=dimensions===1?b*z:1
    g+=line(X(3),Y(1),X(u),Y(w),red,2,'4 4')+dot(X(3),Y(1),9,'white',red)+mark('reconstruction',dot(X(u),Y(w),6,teal))
  }
  g+=box(281,27,185,226,pale)
  if(s===0)return g+txt(373,65,'样本协方差',ink,18)+txt(373,122,'2　　 1',blue,22)+txt(373,160,'1　　 2',blue,22)+txt(373,216,'总方差为 4',muted,16)
  const share=dimensions===1?v/4:1
  return g+txt(373,61,s===2?'第一主轴':'所选子空间',ink,18)+txt(373,104,n(share*100,2)+'%',teal,25,'middle',650)+
    box(301,135,145,13,'white')+box(301,135,145*share,13,teal)+txt(373,176,'保留的样本方差',ink,16)+
    txt(373,218,s>2?'红圈是新读数':'黑点为训练样本',s>2?red:muted,16)
}
export default {
  title:'旋转投影轴，能保留多少变化？',
  params:[P('angle','投影角 θ',45,0,180,5,'°'),O('flip','轴向',1,[[1,'正向'],[-1,'反向']]),O('dims','保留维数',1,[[1,'一维'],[2,'二维']])],
  frames({angle,flip,dims}){
    const theta=angle*Math.PI/180+(flip===1?0:Math.PI),a=Math.cos(theta),b=Math.sin(theta)
    const z=3*a+b, v=2+2*a*b, u=dims===1?a*z:3, w=dims===1?b*z:1,err=(3-u)**2+(1-w)**2
    const clean=x=>+x.toFixed(10)
    return [
      F('从中心化开始',T`S=\frac{X^\top X}{n-1}=\begin{pmatrix}2&1\\1&2\end{pmatrix}`,'四个构造的训练点成对关于原点对称，均值为零。两项读数同尺度，样本协方差矩阵的对角线之和为总方差。',view(0,0,1),{'样本数':4,'总方差':4},false,'S'),
      F('看影子的方差',T`u^\top S u=2+2\cos\theta\sin\theta`,'将每个点在单位方向 u 上的投影写成内积。旋转轴时，投影有时分散、有时挤在一起。这里先只取一条轴。',view(1,theta,1),{'方向角 / 度':angle+(flip===1?0:180),'投影方差':clean(v)},false,'u'),
      F('找到最优方向',T`\nabla_u(u^\top S u-\lambda u^\top u)=0\Rightarrow Su=\lambda u`,'在单位长度约束下求驻点。两个特征值为 3 和 1，任意方向的方差是它们的加权平均。先把轴转到 (1,1)/√2，保留比例达到 3/4。',view(2,Math.PI/4,1),{'最大方差':3,'次大方差':1,'解释比例':.75},true,T`\lambda`),
      F('把读数投影到轴上',T`z=u^\top(3,1)^\top=${n(z,4)}`,'回到所选方向，加入新读数 (3,1)。内积给出沿这条轴的有向长度。反转轴，坐标也变号。',view(3,theta,1),{'投影坐标':clean(z),'沿轴方差':clean(v)},false,'z'),
      F('重构与残差',dims===1?T`\hat x=zu,\quad\|x-\hat x\|^2=${n(err,4)}`:T`\hat x=uu^\top x+u_\perp u_\perp^\top x=x`,
        (dims===1?'坐标乘回单位向量完成重构。两者同时变号，重构点保持不动。偏离主轴后，一般只能称为所选轴。':'两条正交单位轴张成整个平面，训练方差全部保留，读数也能精确还原。')+` 新读数重构平方误差为 ${n(err,4)}。`,
        view(4,theta,dims),{'保留比例':dims===1?clean(v/4):1,'投影坐标':clean(z),'重构一':clean(u),'重构二':clean(w)},false,T`\hat x`)
    ]
  }
}
