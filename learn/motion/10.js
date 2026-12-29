import {F,P,n,txt,line,box,dot,arrow,ink,teal,red,blue,gold,muted,pale} from './pen.js'
const tex=String.raw
export default {
  title:'已经发生的事，当时就看得见吗？',
  params:[P('deadline','冻结距首单',50,24,80,1,'小时'),P('lead','特征早于预测',4,0,24,1,'小时'),P('lag','特征入库延迟',0,0,24,1,'小时')],
  frames({deadline:T,lead,lag}){
    const age=[T,T-24],mature=age.map(h=>h>=48),available=lag<=lead
    const status=mature.map(ok=>ok?'可纳入':'排除'),delta=lag-lead
    const X=h=>100+4.25*h,V=h=>257+7.5*h
    function fig(k){
      let out=txt(18,20,'训练标签　·　距首单的小时数',ink,17,'start',650)
      for(const h of [0,24,48,72])out+=txt(X(h),48,h,muted,15)+line(X(h),61,X(h),138,muted,1,'3 5')
      for(let j=0;j<2;j++){
        const y=83+j*42,start=X(24*j),end=X(48+24*j)
        out+=txt(18,y,'订单 '+(j+1),ink,16,'start')+line(start,y,end,y,'#d6dfda',7)
        out+=line(start,y,Math.min(end,X(T)),y,mature[j]?teal:gold,6)+dot(start,y,5,blue)
        if(k>0)out+=dot(end,y,7,mature[j]?teal:red,'white')
      }
      out+=line(X(T),55,X(T),139,red,2)+txt(X(T),151,'冻结 '+T,red,15)
      if(k>=2){
        out+=txt(18,181,'预测特征　·　以预测时刻为零',ink,17,'start',650)
        const a=V(-lead),b=V(delta)
        out+=line(65,228,450,228,muted,1)+line(257,203,257,249,red,2)
        out+=line(a,228,b,228,available?blue:red,4)+dot(a,228,6,blue)
        if(k>=3)out+=dot(b,228,8,available?teal:red,'white')+txt(b,209,'可见 '+(delta>0?'+':'')+delta,available?teal:red,16)
        out+=txt(a<180?a:164,255,'发生 −'+lead,blue,16)+txt(257,255,'预测 0',red,16)
      }else out+=txt(240,224,k?'圆点为标签成熟时刻，统一等待 48 小时':'第 5 日和第 6 日上午 10 时各有一单',muted,17)
      return out
    }
    return [
      F('冻结训练表',tex`t_1=0,\quad t_2=24,\quad T=${T}`,'第 5 日上午 10 时记为零。冻结时刻 T 之前系统只能看见已经入库的历史。默认 T 为 50 小时，恰为第 7 日中午。',fig(0),{'首单观察 / 小时':age[0],'次单观察 / 小时':age[1]},false,'T'),
      F('等待标签成熟',tex`m_i=t_i+48,\quad m_i\le T`,'假设标签成熟后立即可见。所有订单统一等待 48 小时，避免只留下较快发货的近期样本。恰好 48 小时也可以纳入。',fig(1),{'首单标签':status[0],'次单标签':status[1]},false,'m_i'),
      F('回到各单预测时刻',tex`t_\mathrm{event}=t_\mathrm{pred}-${lead}`,'下图改用每张订单自己的预测时刻作零点。拖动“特征早于预测”改变预测时刻与事件的间隔。发生与可查询是两件事。',fig(2),{'事件提前 / 小时':lead,'入库延迟 / 小时':lag},false,'t_\\mathrm{pred}'),
      F('核查入库时间',tex`a=t_\mathrm{event}+${lag},\quad a-t_\mathrm{pred}=${delta}`,available?'特征已在预测时可见。将入库延迟调得比提前时间更长，观察信息怎样跨过红色边界。':'事件已经发生，但预测时尚未入库。即使今天能够查到，也必须从当时的特征中删除或按缺失处理。',fig(3),{'相对预测 / 小时':delta,'特征':available?'可用':'不可用'},true,'a'),
      F('同时检查两道边界',tex`a_i\le t_{\mathrm{pred},i},\quad m_i\le T`,'上图决定训练时能否使用这一单的标签，下图决定当初预测能否使用这个特征。对已成熟样本也要逐列核查可用时间。',fig(4)+txt(457,18,available?'特征通过':'剔除晚到特征',available?teal:red,15,'end'),{'首单标签':status[0],'次单标签':status[1],'预测特征':available?'可用':'不可用'},false,'T')
    ]
  }
}
