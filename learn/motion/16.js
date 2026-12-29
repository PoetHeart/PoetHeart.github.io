import {mark} from './b-art.js'
import {F,O,P,n,txt,line,box,dot,path,arrow,ink,teal,red,blue,muted,pale} from './pen.js'

const T=String.raw
export default {
  title:'一刀切开订单，再把许多树平均，会改善什么？',
  params:[O('split','左叶与右叶的延迟数',1,[[1,'1 与 3'],[2,'2 与 2'],[0,'0 与 4']]),P('trees','树数 B',5,1,10,1),P('rho','树间相关 ρ',.2,0,1,.1)],
  frames({split,trees,rho}){
    const g=k=>2*(k/4)*(1-k/4), gl=g(split),gr=g(4-split),drop=.5-(gl+gr)/2
    const variance=k=>rho+(1-rho)/k
    const tree=s=>{
      let svg=txt(240,22,'红色为延迟，青色为按时',muted,16)
      if(s>0)svg+=box(134,49,212,49,pale)+txt(240,74,'父节点　4 / 8',ink,18)+arrow(193,98,118,150,blue,2)+arrow(287,98,362,150,blue,2)
      for(let i=0;i<8;i++){
        const late=i<4, left=late?i<split:i<8-split
        const col=left?(late?i:i-4+split):(late?i-split:i-4)
        const x=s===0?83+i*45:(left?51:295)+col*44
        svg+=mark('order'+i,dot(x,s===0?113:177,15,late?red:teal))+mark('number'+i,txt(x,s===0?113:177,i+1,'white',16))
      }
      if(s===0)return svg+txt(240,172,'4 单延迟　/　4 单按时',ink,18)+txt(240,216,'随机抽两次，标签不同的概率为 ½',teal,17)
      for(let i=0;i<2;i++){
        const x=i?362:118
        svg+=txt(x,218,`延迟 ${i?4-split:split} / 4`,ink,17)+txt(x,249,s>1?`G = ${n(i?gr:gl)}`:'占样本的一半',blue,17)
      }
      return svg
    }
    const forest=s=>{
      let svg=txt(240,24,'同一输入 · 各树输出概率取平均',muted,17)
      for(let i=0;i<trees;i++){
        const x=240+(i-(trees-1)/2)*45
        svg+=line(x,68,x,91,teal)+line(x,68,x-11,80,teal)+line(x,68,x+11,80,teal)+dot(x,62,6,teal)+
          dot(x-11,81,4,blue)+dot(x+11,81,4,blue)+line(x,94,240,122,muted,1.5)
      }
      svg+=box(185,120,110,34,teal)+txt(240,137,'平均预测','white',17)
      if(s===0)return svg+txt(240,201,'每棵树方差 v，相异两棵协方差 ρv',ink,18)+txt(240,237,'以下把 v 作为计量单位',muted,16)
      const X=k=>53+(k-1)*42,Y=v=>252-v*80
      svg+=line(48,252,444,252,muted,1)+line(48,Y(rho),444,Y(rho),red,1,'5 5')+
        txt(25,Y(rho),'ρ',red,17)+path(Array.from({length:10},(_,i)=>`${i?'L':'M'}${X(i+1)} ${Y(variance(i+1))}`).join(' '),blue)
      for(let k=1;k<=10;k++)svg+=txt(X(k),267,k,muted,15)
      return svg+mark('variance',dot(X(trees),Y(variance(trees)),7,teal,'white'))
    }
    return [
      F('父节点的混杂度',T`G=1-p^2-(1-p)^2=2p(1-p)`,'想象有放回抽两单。扣掉两单都迟到或都按时的概率，剩下的就是二分类基尼不纯度。',tree(0),{'延迟占比':.5,'父节点 G':.5},false,'G'),
      F('按规则分流',T`p_L=\frac{${split}}4,\quad p_R=\frac{${4-split}}4`,'订单编号保持不变，不同分裂规则让它们落入不同叶子。这里两边各有四单，延迟总数始终为四。',tree(1),{'左叶延迟':split,'右叶延迟':4-split},false,'p_L'),
      F('按样本数加权',T`\Delta G=0.5-\tfrac48 G_L-\tfrac48 G_R=${n(drop)}`,
        '随机取一单，到达两叶的概率由各叶样本数决定。'+(drop?'切分降低了加权不纯度，还需用未参与训练的数据评估泛化。':'两叶比例与父节点相同，切分没有改善。'),tree(2),{'左 G':gl,'右 G':gr,'基尼下降':drop},true,T`\Delta G`),
      F('多树合并',T`\bar T=\frac1B\sum_{j=1}^B T_j`,'把视角转到同一个查询样本。不同训练集与不同随机选择会改变树的预测，森林用各树概率的平均值作为结果。',forest(0),{'树数':trees,'树间相关':rho},false,T`\bar T`),
      F('数清协方差',T`\frac{\mathrm{Var}(\bar T)}v=\frac{B+B(B-1)\rho}{B^2}`,'假设每棵树预测方差均为 v > 0，两两相关都等于 ρ。展开双重求和，B 个自身项与 B(B−1) 个有序交叉项都要保留。蓝线为方差比，横轴为树数。',forest(1),{'自身项':trees,'交叉项':trees*(trees-1),'方差比':variance(trees)},false,T`\rho`),
      F('观察方差下界',T`\frac{\mathrm{Var}(\bar T)}v=\rho+\frac{1-\rho}{B}`,rho===1?'所有树完全相关时方差比一直是 1。即使增加树数，平均预测的方差也不变。':'增加树数只削弱第二项，蓝线逐渐靠近虚线 ρ。降低树间相关能降低此下界，但这里没有比较预测偏差。',forest(2),{'基尼下降':drop,'树数':trees,'方差比':variance(trees),'极限方差比':rho},false,'B')
    ]
  }
}
