import {F,P,O,n,txt,box,arrow,ink,teal,red,blue,muted,pale} from './pen.js'
import {seq,r,cap,strip} from './c-art.js'

export default {
 title:'从补齐的序列到一个梯度',
 params:[P('a','第一句有效长度',2,1,3,1,'格'),P('b','第二句有效长度',3,1,3,1,'格'),O('end','读取方式',1,[[1,'最后有效格'],[0,'末列']]),P('z','第二项指数',3,1,9,1)],
 frames({a,b,end,z}){
  const len=[a,b],last=len.map(t=>end?t-1:2),invalid=last.filter((t,i)=>t>=len[i]).length,p=z/(z+1)
  const slicing=k=>cap(['批次 B  ×  位置 T  ×  特征 D','每句只取一行向量','同一组投影权重用于所有位置'][k])+
   seq(2,i=>txt(16,83+102*i,'句 '+(i+1),ink,17,'start')+seq(3,j=>{
    const x=75+130*j,y=52+102*i,pad=j>=len[i],active=k===1&&j===last[i],c=pad?red:i?blue:teal
    return box(x,y,116,77,active?c:pale)+txt(x+58,y+18,pad?'补齐':'位置 '+j,active?'white':c,16)+seq(k===2?2:4,l=>box(x+8+l*(k===2?52:26),y+37,k===2?47:21,26,active?'white':c,'none',3))
   }))+cap(k===1?'选中补齐格 '+invalid+' 个':k?'每格投影为 2 个分数':'每格有 4 个特征',257,invalid&&k===1?red:muted)
  const prob=cap('类别 1 与类别 2 的概率')+strip([n(1-p),n(p)],68,336,72,i=>i?teal:blue)+box(46,110,388,36,teal)+box(46,110,388*(1-p),36,blue)
  const ex=seq(20,i=>box(49+(i%10)*39,175+41*Math.floor(i/10),31,31,i<Math.floor(20*p)?teal:pale)+box(49+(i%10)*39,175+41*Math.floor(i/10),31*Math.max(0,Math.min(1,20*p-i)),31,teal))
  return [
   F('辨认三条轴',r`X\in\mathbb R^{2\times3\times4}`,'句子靠左排列，短句在右侧补齐。即使长度不同，每句仍占三个位置。',slicing(0),{'有效位置':a+b,'补齐位置':6-a-b},false,'T'),
   F('整型索引降维',r`X[i,t_i,:]\in\mathbb R^4`,invalid?'直接取末列，短句选到了补齐的向量。改为读取最后有效格，观察高亮位置。':'每句保留一个四维向量。有效索引从 0 开始，因而最后有效位置为该句长度减一。试把第一句缩短并读取末列。',slicing(1),{'形状':'(2, 4)','误取补齐':invalid,'位置':last.join('、')},true,'t_i'),
   F('对末轴投影',r`(2,3,4)\cdot (4,2)\to(2,3,2)`,'回到完整批次，四个特征同权重的每一列做点积，得到两个分数。补齐位后续要从有效损失中排除。',slicing(2),{'输出形状':'(2, 3, 2)','权重数':8},false,'XW'),
   F('从分数到概率',r`p_2=\frac{e^{\ln ${z}}}{e^0+e^{\ln ${z}}}\approx ${n(p,5)}`,'另取一对分数 0 和 ln '+z+'。softmax 将指数归一化，色条展示分配给两个类别的概率。',prob+cap('两段合计为 1',206),{'第二项概率':p,'概率和':1},false,'p_2'),
   F('独立抽取二十次',r`E[C]=20p_2,\quad V[C]=20p_2(1-p_2)`,'每次独立按同一分布抽一个类别，第二类出现次数服从二项分布。图中填色表示期望数量，允许小数。',prob+ex,{'期望 / 次':20*p,'方差 / 次²':20*p*(1-p)},false,'C'),
   F('回传真实类别',r`\frac{\partial(\ln\sum_j e^{z_j}-z_2)}{\partial z_2}=p_2-1`,'真实标签为第二类时，对数和的导数给出概率，目标项再减 1。上调第二项分数，负梯度的幅度随之变小。',prob+arrow(434,198,46+388*p,198,red,4)+cap('第二项梯度  '+n(p-1,5),243,red),{'概率':p,'期望 / 次':20*p,'方差 / 次²':20*p*(1-p),'梯度':p-1},false,'z_2')
  ]
 }
}
