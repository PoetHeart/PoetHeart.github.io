import {F,P,O,n,txt,grid,arrow,ink,teal,red,blue,muted} from './pen.js'
import {seq,r,cap,strip,list,chip,total} from './c-art.js'

export default {
 title:'未来的词元为何不能影响前缀？',
 params:[P('v','第四项的值',8,8,80,8),O('mask','可见性',1,[[1,'因果掩码'],[0,'全句可见']]),P('row','观察位置',2,1,4,1)],
 frames({v,mask,row}){
  const V=[2,4,6,v],t=row-1,ok=(i,j)=>!mask||j<=i
  const W=list(4,i=>list(4,j=>ok(i,j)?1/(mask?i+1:4):0)),out=W.map(a=>total(a.map((w,j)=>w*V[j])))
  const input=['起始','订单','已','发货'],target=['订单','已','发货','结束']
  const heat=k=>cap(k===0?'每一行对应一个查询位置':'可见位置平分权重')+
   seq(4,j=>txt(132+84*j,56,input[j],ink,16)+txt(49,92+j*45,input[j],j===t?teal:ink,16))+
   grid(W.map(a=>a.map(w=>w?(k?n(w):'可见'):'×')),90,70,84,45,(i,j)=>i===t&&ok(i,j))
  return [
   F('对齐下一个目标',r`x_t\longrightarrow x_{t+1}`,'自回归训练在每个位置预测下一个词元。若能看见右边的输入，目标本身就可能出现在可用信息中。',cap('输入前缀中的四个位置')+strip(input,80,408,36,i=>i===t?teal:null)+seq(4,i=>arrow(87+102*i,107,87+102*i,162,i===t?teal:muted))+strip(target,188,408,36,i=>i===t?blue:null)+cap('各位置的预测目标',242),{'当前输入':input[t],'预测目标':target[t]},false,'x_t'),
   F('划出可见区域',mask?r`M_{tj}=\begin{cases}0&j\le t\\-\infty&j>t\end{cases}`:r`M_{tj}=0`,mask?'对角线保留当前位置，右上角的未来位置得分加上负无穷。向下移一行，多一个可用位置。':'关闭掩码，前面的位置也能读到后面的值。这里用它作为信息泄漏的对照。',heat(0),{'可见数':mask?row:4,'不可见数':mask?4-row:0},true,'M'),
   F('逐行归一化',r`A_{tj}=\operatorname{softmax}_j(s_t+M_t)`,'令各原始分数相同，所有可见项平分总权重。被排除的项既不进入分子，也不改变分母。',heat(1),{'行和':total(W[t]),'第四项权重':W[t][3]},false,'A'),
   F('查看值的贡献',r`o_{${row}}=\sum_{j=1}^{4} A_{${row}j}v_j\approx${n(out[t])}`,'将各个值乘上当前行权重，再把下排贡献相加。调大第四项，追踪哪条连接会把变化传过来。',cap('原始值')+strip(V,62)+seq(4,j=>arrow(87+102*j,92,87+102*j,166,W[t][j]?teal:muted,2,W[t][j]?'':'3 6')+chip(87+102*j,125,78,'× '+n(W[t][j]),W[t][j]?blue:muted,16,29))+strip(V.map((x,j)=>n(x*W[t][j])),196)+cap('加权贡献之和  '+n(out[t]),251),{'选中位置输出':out[t],'第四项贡献':v*W[t][3]},false,'o_t'),
   F('沿解码层追踪',r`u_t=x_t+\mathrm{Attn}_t(X),\quad z_t=u_t+f(u_t)`,'示意图省去归一化。残差把同一位置的输入相加，逐位置前馈也不会混合其他位置。前缀隔离要求所有层的跨位置连接都遵守因果约束。',cap('用同一位置的残差连接')+seq(4,i=>{
     const y=70+i*48,c=i===t?teal:muted
     return chip(52,y,72,input[i],c,16,30)+arrow(95,y,149,y,c)+chip(212,y,116,'注意力 +',c,16,30)+arrow(276,y,329,y,c)+chip(392,y,112,'前馈 +',c,16,30)
   }),{'选中位置':row,'前缀隔离':mask?'开启':'关闭'},false,'u_t'),
   F('只改第四项',r`V=(2,4,6,${v})`,'固定其余输入并关闭随机失活。'+(mask?'前三行始终得到 2、3、4。第四行可以改变，因为能够读取自身。':'每一行都变成四项的均值，第四项从 8 改到 80 会使均值由 5 变为 23。')+' 数值只对应单头加权输出。',cap('单头输出  ·  上为原值，下为新值')+strip(mask?[2,3,4,5]:[5,5,5,5],75,408,36,muted)+seq(4,j=>arrow(87+102*j,105,87+102*j,170,ok(j,3)?red:teal))+strip(out.map(x=>n(x)),198,408,36,i=>ok(i,3)?red:teal)+cap('红色位置可读到第四项',251,red),Object.fromEntries(out.map((x,i)=>['位置 '+(i+1),x])),false,'V')
  ]
 }
}
