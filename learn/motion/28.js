import {F,P,O,n,txt,line,box,dot,ink,teal,red,blue,gold,muted} from './pen.js'
import {seq,r,cap,trace} from './c-art.js'

export default {
 title:'拆成多头以后，什么变多了？',
 params:[O('h','头数',2,[[1,'1'],[2,'2'],[4,'4'],[8,'8']]),P('t','位置编号',0,0,12,1)],
 frames({h,t}){
  const d=8/h,c=[teal,blue,gold,red],col=i=>c[Math.floor(i/d)%4]
  const matrix=k=>cap(k===0?'输入  ·  3 × 8':k===1?'分头投影  ·  以查询 Q 为例':'拼接  ·  按特征列合并')+
   seq(8,i=>seq(3,j=>box(41+i*50+(k===1&&i%d===0?4:0),77+j*44,46-(k===1&&i%d===0?4:0),40,k===0?muted:col(i),'none',4)))+
   seq(h,i=>txt(40+d*50*(i+.5),232,'H'+(i+1),col(i*d)))+cap('每头宽度  '+d,51,muted)
  const blocks=seq(h,j=>{
    const sx=55+j%4*106, sy=51+Math.floor(j/4)*111
    return seq(9,k=>box(sx+k%3*24,sy+Math.floor(k/3)*24,22,22,c[j%4],'none',3))+txt(sx+34,sy+85,'H'+(j+1),muted,16)
  })
  const X=x=>45+32*x,Y=y=>150-75*y
  return [
   F('固定模型宽度',r`n=3,\quad D=8`,'一行代表一个词元，八列是每个位置的特征。模型总宽度固定，改变头数只重新分配每头可用的维度。',matrix(0),{'位置数':3,'总宽度':8},false,'D'),
   F('拆出各头',r`d=D/h=8/${h}=${d}`,'每头都有独立的查询、键和值投影。这里把投影列按头分组，头数必须整除总宽度。',matrix(1),{'头数':h,'每头宽度':d},false,'d'),
   F('数一数注意力分数',r`N_{score}=hn^2=${9*h}`,'每头都要让三个查询分别匹配三个键。调高头数，观察新增的 3 × 3 小方阵。这些分数随输入变化。',cap('每个小格代表一次查询与键的匹配')+blocks,{'每头分数':9,'总分数':9*h},true,'hn^2'),
   F('串接各头',r`[H_1,\ldots,H_h]W_O\in\mathbb R^{3\times8}`,'每头先用自己的权重混合值，再把特征列拼起来。拼接后宽度回到 8，输出投影可以跨头混合信息。',matrix(2),{'拼接形状':'(3, 8)','输出投影权重':64},false,'W_O'),
   F('单独统计参数',r`3hDd+D^2=4D^2=256`,'每类投影都有 h 组 8 × d 权重。相乘时头数抵消。忽略偏置，四个投影的权重总数保持不变。',cap('无偏置投影  ·  每个小格是一个可训练权重')+seq(4,k=>seq(64,i=>box(28+113*k+i%8*11,88+Math.floor(i/8)*11,9,9,k===3?ink:col(i%8),'none',1))+txt(72+113*k,210,['Q','K','V','O'][k],ink,19)),{'总分数':9*h,'Q、K、V 权重':3*h*8*d,'全部权重':3*h*8*d+64},false,'D^2'),
   F('给相同词元编码位置',r`(PE_{t,0},PE_{t,1})=(\sin t,\cos t)`,'这是原始正弦位置编码的第一对通道。拖动位置，读取该处的两个分量。连续曲线辅助观察，实际只在整数位置取值。',cap('第一对通道  ·  绿色 sin，蓝色 cos')+line(45,150,429,150)+trace(Math.sin,0,12,X,Y)+trace(Math.cos,0,12,X,Y,blue)+line(X(t),53,X(t),237,muted,1,'4 4')+dot(X(t),Y(Math.sin(t)),7,teal,'white')+dot(X(t),Y(Math.cos(t)),7,blue,'white')+txt(X(t),254,'t='+t),{'sin':Math.sin(t),'cos':Math.cos(t),'总分数':9*h,'权重数':256},false,'t')
  ]
 }
}
