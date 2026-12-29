import {mark} from './b-art.js'
import {F,P,O,n,txt,line,box,dot,path,arrow,ink,teal,red,blue,muted,pale} from './pen.js'

const T=String.raw, gradients=[-2,1,1,-1], eps=1e-8
function memory(t,m,v,on){
  const row=(i,b,val,c,name)=>{
    let x=98,y=89+108*i
    const den=1-b**t
    let s=txt(23,y+17,name,c,18,'start',650)+box(x,y,350,34,pale)
    for(let j=0;j<t;j++){
      const w=350*(1-b)*b**(t-j-1)/(on?den:1)
      s+=box(x,y,w,34,c,w<5?'none':'white',w<5?0:2)
      if(w>40)s+=txt(x+w/2,y+17,`g${j+1}${i?'²':''}`,'white',16)
      x+=w
    }
    return s+txt(98,y-22,`权重和  ${n(on?1:den,6)}`,muted,16,'start')+
      txt(448,y-22,`值  ${n(on?val/den:val,6)}`,c,17,'end',650)
  }
  return txt(240,24,on?'校正后 · 已有梯度重新分配权重':'校正前 · 空白代表零初值的影响',ink,18)+
    row(0,.9,m,teal,on?'M':'m')+row(1,.999,v,blue,on?'V':'v')+
    txt(240,257,'上排跟踪方向，下排跟踪梯度平方',muted,16)
}
function chart(a,b,eta){
  const X=i=>59+i*90,Y=w=>164-(w-1)*720
  let s=txt(22,20,`η = ${n(eta,3)}`,ink,17,'start')+txt(460,20,'同一序列 · 两条更新轨迹',muted,16,'end')
  for(const k of [.9,1,1.1])s+=txt(28,Y(k),n(k),muted,16)+line(55,Y(k),455,Y(k),'#cfddd6',1)
  for(const [j,arr] of [a,b].entries()){
    const c=j?blue:teal
    s+=path(arr.map((w,i)=>(i?'L':'M')+X(i)+' '+Y(w)).join(' '),c,3,'none',j?'6 4':'')
    arr.forEach((w,i)=>{s+=mark('weight'+j+'-'+i,dot(X(i),Y(w),j?4:6,c,'white'))})
  }
  return s+txt(240,258,`Adam  ${n(a.at(-1),6)}`,teal,17,'end',650)+txt(270,258,`SGD  ${n(b.at(-1),6)}`,blue,17,'start',650)+
    gradients.map((z,i)=>txt(X(i+1),43,`g${i+1} = ${z}`,i+2===a.length?red:muted,16)).join('')
}
export default {
  title:'当前梯度转正，为什么 Adam 仍会增加权重？',
  params:[P('eta','学习率 η',.01,0,.025,.001,'',true),O('correct','更新方式',1,[[1,'标准 Adam'],[0,'去掉偏差校正']])],
  frames({correct},at){
    const frames=[], adam=[1],sgd=[1]
    let m=0,v=0
    for(let t=1;t<=gradients.length;t++){
      const g=gradients[t-1]
      m=.9*m+.1*g
      v=.999*v+.001*g*g
      const M=m/(1-.9**t), V=v/(1-.999**t)
      if(t===1){
        frames.push(
          F('共同起点',T`w_0=1,\qquad m_0=v_0=0`,'两种方法都用预先给定的同一串梯度。这样能单独观察更新规则，真实训练时两条路径通常会得到不同梯度。',chart(adam,sgd,at(0).eta),{'初始权重':1,'首个梯度':g},false,'w_0'),
          F('积累两类历史',T`\begin{aligned}m_t&=0.9m_{t-1}+0.1g_t\\v_t&=0.999v_{t-1}+0.001g_t^2\end{aligned}`,'首个梯度为 −2。初值为零，第一次更新只纳入梯度的 10% 和梯度平方的 0.1%，第一条带保留方向，第二条不保留符号。',memory(1,m,v,false),{'一阶矩 m':m,'二阶原点矩 v':v},false,'m_t'),
          F('补足初始权重',T`M_t=\frac{m_t}{1-0.9^t},\quad V_t=\frac{v_t}{1-0.999^t}`,'展开递推式，已出现的梯度权重形成等比数列，总和为 1 − βᵗ。除以这个和能补偿零初始化。'+(correct?'后续更新采用校正值。':'当前对照仍用原始矩更新。'),memory(1,m,v,true),{'校正一阶矩 M':M,'校正二阶矩 V':V},true,'V_t'))
      }
      const eta=at(frames.length).eta, step=-eta*(correct?M:m)/(Math.sqrt(correct?V:v)+eps)
      adam.push(adam.at(-1)+step)
      sgd.push(sgd.at(-1)-eta*g)
      const why=['分母取二阶原点矩的平方根，再加 10⁻⁸ 保护除法。','本步梯度为正，但历史使 m 仍为负。正学习率下，Adam 与 SGD 朝相反方向走。','连续两次正梯度让一阶矩转正。更新方向由当前和过去的梯度共同决定。','同样的输入序列产生了不同路径。这只比较更新量，无法推断哪个优化器效果更好。'][t-1]
      frames.push(F('第 '+t+' 次更新',correct?T`\Delta w_t=-\eta\frac{M_t}{\sqrt{V_t}+\varepsilon}`:T`\Delta w_t=-\eta\frac{m_t}{\sqrt{v_t}+\varepsilon}`,
        why+` 本步 g = ${g}，m = ${n(m,6)}，v = ${n(v,6)}。`+(correct?'':'此处为取消偏差校正的对照。'),
        chart(adam,sgd,eta),{'学习率':eta,'Adam 增量':step,'Adam 权重':adam.at(-1),'SGD 权重':sgd.at(-1)},t===2,T`\eta`))
    }
    return frames
  }
}
