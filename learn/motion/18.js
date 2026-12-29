import {mark} from './b-art.js'
import {F,P,n,txt,line,box,dot,arrow,ink,teal,red,blue,muted,pale} from './pen.js'

const T=String.raw, data=[2,3,8,11]
const assign=c=>data.map(x=>Math.abs(x-c[0])<=Math.abs(x-c[1])?0:1)
const update=(c,a)=>c.map((v,k)=>{
  const cluster=data.filter((_,i)=>a[i]===k)
  return cluster.length?cluster.reduce((a,b)=>a+b,0)/cluster.length:v
})
const cost=(c,a)=>data.reduce((s,v,i)=>s+(v-c[a[i]])**2,0)
const stats=(c,a)=>({'中心 A / 分钟':c[0],'中心 B / 分钟':c[1],'归组':a.map(k=>k?'B':'A').join(''),'J / 分钟²':cost(c,a)})
function view(c,a,old){
  const X=x=>36+34*x,mid=X((c[0]+c[1])/2)
  let g=txt(240,19,'等待时间（分钟）',muted,17)+line(36,119,444,119,muted,1)
  for(let k=0;k<=12;k+=2)g+=txt(X(k),143,k,muted,16)
  if(c[0]!==c[1])g+=line(mid,36,mid,225,red,1.5,'4 5')
  for(const [i,v] of data.entries()){
    const col=a?(a[i]?blue:teal):ink
    if(a)g+=line(X(v),80,X(c[a[i]]),a[i]?211:171,col,1.5)
    g+=mark('time'+i,dot(X(v),80,8,col,'white'))+txt(X(v),54,v,col,18)
  }
  for(let k=0;k<2;k++){
    const y=k?211:171,col=k?blue:teal,u=X(c[k])
    if(old&&old[k]!==c[k])g+=dot(X(old[k]),y,6,'white',col)+arrow(X(old[k]),y,u,y,col,2)
    g+=mark('center'+k,box(u-12,y-12,24,24,col,'none',4))+mark('tag'+k,txt(u,y,k?'B':'A','white',14))
  }
  return g+txt(240,252,c[0]===c[1]?'中心重合 · 等距优先 A':`虚线分界　${n((c[0]+c[1])/2)} 分钟`,red,17)
}
export default {
  title:'先移动数据标签，还是先移动中心？',
  params:[P('a','初始中心 A',2,0,12,.5,'分钟'),P('b','初始中心 B',8,0,12,.5,'分钟')],
  frames({a,b}){
    let c=[a,b],group=assign(c)
    const empty=group.every(i=>i===group[0])
    const fs=[
      F('标出两个中心',T`\mu_A=${a},\quad\mu_B=${b}`,'圆点是固定的四个观测，方块是两个待更新的中心。只比较一维距离，两个不同中心的中点就是等距分界。',view(c),{'中心 A / 分钟':a,'中心 B / 分钟':b},false,T`\mu_A`),
      F('固定中心归组',T`c_i=\arg\min_k (x_i-\mu_k)^2`,'每个点独立选择平方距离最小的中心，等距优先 A。逐项选最小值不会增加总和。'+(empty?'当前出现空簇，后续更新将保留它的旧中心。':''),view(c,group),stats(c,group),false,'c_i'),
      F('固定标签求导',T`\partial_{\mu_k} J=2\sum_{i:c_i=k}(\mu_k-x_i)`,'暂时冻结每条连线，只对对应中心求导。非空簇的二阶导数等于样本数的两倍，故导数为零处为最小值。空簇无均值，沿用旧中心。',view(c,group),stats(c,group),true,'J')
    ]
    for(let t=1;t<=2;t++){
      const old=c
      c=update(old,group)
      const before=cost(old,group),after=cost(c,group)
      fs.push(F('第 '+t+' 轮移动中心',T`\mu_k=\frac{\sum_{i:c_i=k}x_i}{n_k},\quad n_k>0`,
        `非空簇中心移到组内均值，空心标记显示移动前的位置。标签暂时不变，平方和由 ${n(before)} 变成 ${n(after)} 分钟²。`,view(c,group,old),stats(c,group),false,T`\mu_k`))
      const next=assign(c),stable=next.every((k,i)=>k===group[i])
      group=next
      fs.push(F('第 '+t+' 轮重新归组',T`J=\sum_i (x_i-\mu_{c_i})^2=${n(cost(c,group))}`,stable?'每个点仍然选择原来的中心。继续交替更新也不会变化，但这不保证目标值是所有初始位置中的最小值。':'中心移动后重新比较每个点的距离，新标签会影响下一次中心更新。',view(c,group),stats(c,group),false,'J'))
    }
    return fs
  }
}
