import {F,P,O,n,txt,line,box,dot,grid,arrow,ink,teal,red,blue,muted,pale} from './pen.js'
const tex=String.raw
export default {
  title:'一行订单怎样变成一个预测？',
  params:[P('items','首单件数',2,1,9,1,'件'),O('column','标签形状',0,[[0,'一维 (2,)'],[1,'列向量 (2, 1)']])],
  frames({items,column}){
    const X=[[items,4],[1,8]],y=[8,11],z=X.map(([a,b])=>2*a+.5*b),pred=z.map(v=>v+3)
    const err=pred.map((v,i)=>v-y[i]),mae=(Math.abs(err[0])+Math.abs(err[1]))/2
    const stats={'首单 / 分钟':pred[0],'次单 / 分钟':pred[1]},shape=column?'(2, 1)':'(2,)'
    function matrix(stage){
      const row=stage-1
      const result=stage===3?pred:z
      let out=txt(82,37,'件数　排队单',ink,17)+txt(217,37,'权重',ink,17)+txt(394,37,stage===3?'加偏置 3':'加权和')
      out+=grid(X,18,66,63,56,i=>i===row)+txt(163,122,'×',muted,23)+grid([[2],[.5]],184,66,66,56,()=>stage>0&&stage<3)
      for(let i=0;i<2;i++){
        const on=stage>i,cy=94+56*i
        out+=arrow(265,cy,329,cy,on?teal:muted,2)+box(341,cy-24,106,48,on?teal:pale)
        out+=txt(394,cy,on?result[i]:'…',on?'white':muted,20)
      }
      const notes=['X (2, 2)      ×      w (2,)      →      (2,)','首单　'+items+' × 2 + 4 × 0.5 = '+z[0],'次单　1 × 2 + 8 × 0.5 = 6','两行共享 3 分钟准备时间']
      return out+txt(240,226,notes[stage],teal,18)
    }
    function pair(final){
      const bad=column&&!final
      let out=txt(72,30,'预测 (2,)')+txt(246,30,'标签 '+(final?'(2,)':shape))+txt(406,30,'误差')
      for(let i=0;i<2;i++){
        const cy=85+75*i
        out+=box(27,cy-25,90,50,pale)+txt(72,cy,pred[i],teal,21)+line(117,cy,200,cy,teal,3)
        if(bad) out+=line(117,cy,200,245-cy,red,2,'5 4')
        out+=box(200,cy-25,92,50,pale)+txt(246,cy,y[i],blue,21)
        out+=arrow(296,cy,345,cy,bad?red:muted)+txt(406,cy,final?n(err[i]):bad?'停':'?',bad?red:ink,19)
      }
      return out+txt(240,232,bad?'广播将产生四个差值，先对齐形状':final?'逐单绝对误差合计 '+n(2*mae)+' 分钟':'一单配一个标签',bad?red:teal,17)
    }
    return [
      F('排列特征',tex`X=\begin{bmatrix}${items}&4\\1&8\end{bmatrix},\quad w=\begin{bmatrix}2\\0.5\end{bmatrix}`,'一行对应一张订单。第一列按件数计时，第二列按前面排队的订单数计时。两列和两个权重的顺序必须一致。',matrix(0),{'样本数':2,'特征数':2},false,'X'),
      F('首行点积',tex`z_1=${items}\times 2+4\times0.5=${z[0]}`,'将每个特征乘上单位时间，再把两个分钟数相加。此时还没有计入固定准备时间。',matrix(1),{'首单加权和 / 分钟':z[0],'首单件数':items},false,'z_1'),
      F('沿行计算',tex`z_2=1\times2+8\times0.5=6`,'重复相同的运算，第二行使用相同的权重。两行均已完成，矩阵与一维向量的乘积仍是一维向量。',matrix(2),{'首单加权和':z[0],'次单加权和':z[1]},false,'z_2'),
      F('广播偏置',tex`\hat y=Xw+3=(${pred[0]},9)`,'标量偏置 3 广播到每一行。使用给定参数直接预测的过程称为推断。',matrix(3),stats,false,'\\hat y'),
      F('对齐形状',column?tex`(2,)-(2,1)\longrightarrow(2,2)`:tex`(2,)-(2,)\longrightarrow(2,)`,column?'先停下相减。NumPy 会把维度从右对齐，让每个预测与两个标签都相减。确认每行只有一个目标，再用 y[:, 0] 取出一维标签。':'预测与实测形状都为 (2,)，并且订单顺序一致，两个位置才可以逐项相减。可切换列向量，查看广播风险。',pair(false),{'标签形状':shape,'操作':column?'先转为一维':'逐项相减'},true,'y'),
      F('平均绝对误差',tex`\mathrm{MAE}=\tfrac{|${err[0]}|+|-2|}{2}=${n(mae)}`,(column?'已显式取出一维标签。':'')+'用对应订单的预测减去实测 8、11 分钟。先取绝对值再平均，避免高估和低估互相抵消。',pair(true),{...stats,'MAE / 分钟':mae},false,tex`\mathrm{MAE}`)
    ]
  }
}
