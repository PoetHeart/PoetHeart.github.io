import {F,O,n,txt,line,box,dot,arrow,ink,teal,red,blue,gold,muted,pale} from './pen.js'
const tex=String.raw
export default {
  title:'排序完全相同，概率也一样好吗？',
  params:[O('power','概率变换',1,[[1,'原概率'],[2,'全部平方']]),O('sample','样本',0,[[0,'教材四单'],[1,'加入同分情形'],[2,'只看正例']])],
  frames({power,sample}){
    const raw=sample===2?[.9,.6]:[.9,.6,sample===1?.6:.8,.2],p=raw.map(v=>v**power),y=p.map((_,i)=>+(i<2))
    const pairs=[]
    p.slice(0,2).forEach((a,j)=>p.slice(2).forEach((b,k)=>pairs.push([j,k+2,a>b?1:a===b?.5:0])))
    const sum=x=>x.reduce((s,v)=>s+v,0),mean=x=>sum(x)/x.length
    const wins=sum(pairs.map(t=>t[2])),auc=pairs.length?wins/pairs.length:'未定义'
    const err=p.map((v,i)=>(v-y[i])**2),orig=mean(raw.map((v,i)=>(v-y[i])**2)),score=mean(err)
    const groups=[0,1].map(k=>p.map((v,i)=>({v,i})).filter(t=>+(t.v>=.5)===k))
    function ranking(k){
      let out=txt(240,24,k===0?'正例在左，负例在右':'每条连线代表一对样本',ink,18)
      const Y=i=>91+(i%2)*102
      if(k>0)pairs.forEach(([a,b,s],i)=>{
        if(k===1&&i>1)return
        out+=line(101,Y(a),380,Y(b),s===1?teal:s===0?red:gold,3,s===.5?'4 5':'')
      })
      p.forEach((v,j)=>{
        const x=j<2?74:406
        out+=dot(x,Y(j),27,j<2?teal:blue)+txt(x,Y(j),n(v),'white',17)
      })
      return out+txt(240,258,pairs.length?'绿线胜，红线负，金色虚线平局':'没有负例，无法配对',muted,16)
    }
    function distances(k){
      const X=v=>82+350*v
      let out=txt(82,20,'0',muted,16)+txt(432,20,'1',muted,16)+txt(255,20,'预测与真实标签的距离',ink,17)
      p.forEach((v,i)=>{
        const cy=63+51*i,c=y[i]?teal:blue
        out+=txt(14,cy,y[i]?'正例':'负例',c,16,'start')+line(X(0),cy,X(1),cy,'#d4deda',2)
        out+=line(X(v),cy,X(y[i]),cy,c,4)+dot(X(raw[i]),cy,8,'none',muted)+dot(X(v),cy,5,c)+box(X(y[i])-5,cy-5,10,10,c,'none',1)
        out+=txt(250,cy-16,k===3?'p = '+n(v):'平方误差 '+n(err[i],5),c,15)
      })
      return out+txt(240,260,k===3?'空圈为原始概率，方块为真实标签':'用每段距离的平方计算 Brier 分数',muted,16)
    }
    function calibrate(){
      const X=v=>44+193*v,Y=v=>228-193*v
      let out=line(44,35,44,228)+line(44,228,237,228)+line(44,228,237,35,muted,2,'5 5')
      out+=txt(44,16,'阳性比例',muted,15)+txt(142,262,'箱内平均概率',muted,16)
      for(const v of [0,.5,1])out+=txt(X(v),243,v,muted,14)+txt(25,Y(v),v,muted,14)
      groups.forEach((g,k)=>{
        const c=k?teal:blue
        out+=txt(277,65+86*k,(k?'p ≥ 0.5':'p < 0.5')+'　'+g.length+' 单',c,17,'start')
        if(g.length){
          const v=mean(g.map(t=>t.v)),r=mean(g.map(t=>y[t.i]))
          out+=dot(X(v),Y(r),8,c,'white')+txt(277,98+86*k,'('+n(v)+', '+n(r)+')',ink,16,'start')
        }
      })
      return out
    }
    return [
      F('分开正负例',tex`p'=p^{${power}}`,'按真实标签分组。每个圆内是当前选定的预测概率。平方变换在 0 到 1 上严格递增。',ranking(0),{'正例数':2,'负例数':p.length-2},false,'p'),
      F('逐对计分',tex`h(a,b)=\mathbf1_{a>b}+\tfrac12\mathbf1_{a=b}`,'先让首个正例与所有负例比较。正例分数较高得一分，同分得半分，较低得零分。',ranking(1),{'首个正例得分':sum(pairs.slice(0,2).map(t=>t[2])),'配对次数':p.length-2},false,'h'),
      F('求排序指标',pairs.length?tex`\mathrm{AUC}=\frac{${n(wins)}}{${pairs.length}}=${n(auc)}`:tex`N_+N_-=0`,pairs.length?'两组全部配对，按得分总和除以配对数。切换平方变换后，顺序和同分关系都不变。':'缺少负例，配对数为零，AUC 未定义。仍可以逐样本检查预测误差。',ranking(2),{'总得分':wins,'配对次数':pairs.length,AUC:auc},false,tex`\mathrm{AUC}`),
      F('比较概率距离',tex`d_i=p_i'-y_i`,power===2?'平方变换将圆点向零移动。正例离真实标签更远，负例离真实标签更近，排序关系仍保持。':'切换到全部平方，比较每个点离标签的距离。排序只反映相对次序，不能说明概率的绝对偏差。',distances(3),{'首个正例距离':1-p[0],AUC:auc},true,'d_i'),
      F('累加平方误差',tex`\mathrm{BS}=\frac1{${p.length}}\sum_i(p_i'-y_i)^2`,'把各单误差平方后求平均。Brier 分数同时受区分力和校准影响，数值更低说明这批样本上的平方损失更小。',distances(4),{'原 Brier':orig,'当前 Brier':score},false,tex`\mathrm{BS}`),
      F('检查校准分箱',tex`(\bar p_B,\bar y_B),\quad B\in\{[0,.5),[.5,1]\}`,'分箱后，横轴是箱内平均概率，纵轴是阳性比例。虚线表示二者相等。样本很少，不能据此判定总体校准。',calibrate(),{AUC:auc,'原 Brier':orig,'当前 Brier':score,'下箱样本数':groups[0].length},false,tex`\bar p_B`)
    ]
  }
}
