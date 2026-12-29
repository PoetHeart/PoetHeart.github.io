import {F,P,O,n,txt,line,box,dot,arrow,ink,teal,red,blue,gold,muted,pale} from './pen.js'
const tex=String.raw
export default {
  title:'为什么不能拿第七天选模型？',
  params:[P('end','尝试将调参区延长到',6,6,8,1,'日'),P('error','B 在第 6 天的绝对误差',3,0,9,1,'分钟')],
  frames({end,error}){
    const b=(4+error)/2,best=b<4?'B':'A',blocked=end>6
    const fig=k=>{
      let out=txt(18,20,['封存未来','第一折','第二折','合并两折','锁定候选','重新训练','独立测试'][k],ink,18,'start',650)
      for(let t=1;t<=8;t++){
        const x=15+(t-1)*56
        const kind=t>6?(k===6?3:0):k===0?0:k===1?(t<=4?1:t===5?2:0):k===2?(t<=5?1:2):k<5?(t<=4?1:2):1
        const color=[pale,teal,blue,gold][kind]
        out+=txt(x+26,56,'第'+t+'天',ink,15)+box(x,75,52,45,color,blocked&&t>6&&t<=end?red:'none',5)
        out+=txt(x+26,97,['封存','训练','验证','测试'][kind],kind?'white':muted,16)
      }
      if(blocked)out+=txt(457,20,'第 7–8 天已锁定，调参止于第 6 天',red,15,'end')
      if(k===0)return out+line(15,145,347,145,teal,3)+line(351,145,459,145,gold,3)+txt(182,168,'训练和选择',teal,17)+txt(404,168,'测试',gold,17)
      for(let i=0;i<2;i++){
        const cy=177+55*i,values=i?[4,error]:[3,5],color=i?blue:teal
        out+=txt(20,cy,'模型 '+(i?'B':'A'),color,17,'start')
        for(let j=0;j<2;j++){
          if(k<j+1)continue
          const x=93+117*j,val=values[j]
          out+=box(x,cy-15,106,30,pale)+box(x,cy-15,10*val,30,color,'none',4)
          out+=txt(x+101,cy,val,ink,16,'end')
          if(!i)out+=txt(x+53,144,'第 '+(5+j)+' 天',muted,15)
        }
        if(k>=3)out+=txt(394,cy,'均值 '+n(i?b:4),(i?'B':'A')===best&&k>=4?teal:ink,18,'middle',k>=4&&(i?'B':'A')===best?750:450)
      }
      return out+txt(240,266,'折内绝对误差 · 分钟',muted,15)
    }
    return [
      F('预先封存',tex`\mathrm{test}=\{7,8\}`,blocked?'测试日不能用于调参。已拒绝延长请求，保留第 7–8 天作为独立测试。':'假定每天标签当天成熟。按照时间顺序排列，先把最后两天封存，防止未来信息进入选择过程。',fig(0),{'调参截止日':6,'越界请求':blocked?'已拦截':'无'},false,tex`\mathrm{test}`),
      F('第 5 天验证',tex`1{:}4\rightarrow5`,'只用第 1–4 天拟合预处理和两个候选模型，再预测第 5 天，记录各自绝对误差。',fig(1),{'A / 分钟':3,'B / 分钟':4},false,'5'),
      F('向前滚动一日',tex`1{:}5\rightarrow6`,'训练窗增加一天。重新拟合预处理器并训练两个模型，这一折只能由第 6 天评分。',fig(2),{'A / 分钟':5,'B / 分钟':error},false,'6'),
      F('汇总折内误差',tex`\mathrm{MAE}_A=\frac{3+5}2,\quad\mathrm{MAE}_B=\frac{4+${error}}2`,'两折各有一个验证样本，等权取平均得到两天的平均绝对误差。',fig(3),{'A / 分钟':4,'B / 分钟':b},false,tex`\mathrm{MAE}`),
      F('锁定候选',tex`\arg\min_j\mathrm{MAE}_j`, (b===4?'两者同分，按本例预先规定的平局规则选 A。':'验证误差更小的候选是 '+best+'。')+'此时不允许查看第 7、8 天的表现来改变选择。',fig(4),{'选定模型':best,'调参截止日':6},true,tex`\min`),
      F('在前六天重训',tex`\mathrm{fit}_{${best}}(1{:}6)`,'使用已选设置在前六天重新拟合预处理与模型，保留最后两天独立。',fig(5),{'重训天数':6,'测试天数':2},false,best),
      F('解封测试集',tex`1{:}6\rightarrow\{7,8\}`,'第 7、8 天仅在最后进行评估。教材只给出验证误差，没有提供测试结果，不能用验证均值替代。',fig(6),{'验证 A / 分钟':4,'验证 B / 分钟':b,'选择':best,'测试结果':'未提供'},false,tex`\{7,8\}`)
    ]
  }
}
